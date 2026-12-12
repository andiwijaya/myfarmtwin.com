// Photos use a separate key and a maximum of ~768 KiB. Never write a save here.
export const ALBUM_KEY='myfarmtwin.local.album.v1';
/** @typedef {{image:string,day:number,hour:number}} Picture */
/** @param {Picture} item */
function valid(item){
 return !!item&&Number.isSafeInteger(item.day)&&item.day>0&&Number.isInteger(item.hour)&&item.hour>=0&&item.hour<24&&
  typeof item.image==='string'&&item.image.length<=64000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(item.image);
}
/** @param {Pick<Storage,'getItem'>} store @returns {Picture[]} */
export function pictures(store){
 const raw=store.getItem(ALBUM_KEY);
 if(raw===null)return [];
 if(raw.length>770000)throw Error('albumInvalid');
 const items=JSON.parse(raw);
 if(!Array.isArray(items)||items.length>12||!items.every(valid))throw Error('albumInvalid');
 return items;
}
/** @param {Pick<Storage,'getItem'|'setItem'>} store @param {Picture[]} prior @param {number} index @param {Picture|null} photo */
export function changePhoto(store,prior,index,photo){
 const items=pictures(store);
 if(JSON.stringify(items)!==JSON.stringify(prior))throw Error('albumChanged');
 if(!Number.isInteger(index)||index<0||index>=12||index>items.length)throw Error('albumFull');
 if(photo){
  if(!valid(photo))throw Error('photoTooLarge');
  items[index]=photo;
 }else{
  if(index>=items.length)throw Error('albumInvalid');
  items.splice(index,1);
 }
 store.setItem(ALBUM_KEY,JSON.stringify(items));
 return items;
}
/** @param {HTMLCanvasElement} source @param {number} tick @returns {Picture} */
export function capture(source,tick){
 const small=document.createElement('canvas'),ratio=Math.min(1,440/Math.max(source.width,source.height));
 small.width=Math.round(source.width*ratio);small.height=Math.round(source.height*ratio);
 const ctx=small.getContext('2d');if(!ctx)throw Error('captureFailed');
 ctx.drawImage(source,0,0,small.width,small.height);
 for(const q of [.84,.71,.57,.41]){
  const image=small.toDataURL('image/jpeg',q);
  const item={image,day:Math.floor(tick/24)+1,hour:tick%24};
  if(valid(item))return item;
 }
 throw Error('photoTooLarge');
}
