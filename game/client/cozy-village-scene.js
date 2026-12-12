import {Group,CanvasTexture,Sprite,SpriteMaterial,SRGBColorSpace,Mesh,Color} from 'three';
import {modules,orchard} from './cozy-catalog.js';
import {moduleReason,waterLimit} from './cozy-village.js';
import {neighbors,people,guestRoute,calendar} from './cozy-calendar.js';
import {worldPoint} from './cozy-worker-routes.js';
import {cropReady} from './cozy-garden.js';
import {COZY_GOODS,quoteLot} from './cozy-domain.js';
/** @typedef {import('./cozy-domain.js').CozyState} Farm */
/** @typedef {import('./cozy-domain.js').Placement} Place */
/** @typedef {import('./cozy-village.js').Site} Site */
/** @typedef {{x:number,z:number}} Point */

const paints=[0xffffff,0xef9e68,0x71cbb0,0xb2a3dd];
/** @param {Place[]} items @param {number} row */
export function basketPoint(items,row){
 const beds=items.filter(p=>p.kind==='bed'&&Math.floor(Number(p.id.slice(4))/6)===row);
 const end=beds.sort((a,b)=>b.x-a.x)[0];
 if(!end)return null;
 return worldPoint(end,.51,.63);
}
/** @param {Group} group @param {Site} site @param {Farm} s @param {any} world */
function appearance(group,site,s,world){
 const ratio=site.water/waterLimit(site);
 const def=modules[site.kind]||orchard[site.kind];
 const height=site.kind==='tank'?1.93:site.kind==='catchment'?.84:.61;
 group.traverse(node=>{
  // GLTFLoader uniquifies duplicate names across the entire template tree.
  const role=node.name.replace(/_\d+$/,'');
  if(role==='reservoir'){node.visible=ratio>0;node.scale.y=Math.max(.001,ratio);}
  if(role==='float')node.position.y=.14+height*ratio;
  if(role==='produce')node.visible=!!site.stock||!!site.job&&site.job.finish<=s.tick||(['twins','light','lantern'].includes(site.kind)&&(s.tick%24>=18||s.tick%24<6));
  if(role==='friend_awning')node.visible=(s.village?.friends.sari??0)>=3;
  if(role==='sapling')node.scale.setScalar(site.stock?1:.71+.29*site.work/def.hours);
  if(role==='flow')node.visible=moduleReason(s,site)==='running';
  if(role==='tilapia'){node.visible=site.fish>0;node.scale.setScalar(Math.cbrt(site.fish/500));}
  if(role==='lettuce'){node.visible=site.active;node.scale.y=.27+.73*site.work/def.hours;}
  if(role==='accent'){
   node.traverse(child=>{
    if(!(child instanceof Mesh)||Array.isArray(child.material))return;
    if(!child.userData.baseColor)child.userData.baseColor=child.material.color.clone();
    if(!child.userData.ownedMaterials){
     child.material=child.material.clone();
     child.userData.ownedMaterials=true;world.ownedMaterials.add(child.material);
    }
    const sari=site.kind==='warung'&&(s.village?.friends.sari??0)>=3;
    const tint=new Color(sari?0xffce66:paints[site.color]);
    child.material.color.copy(child.userData.baseColor).lerp(tint,sari?.84:site.color?.64:0);
   });
  }
 });
}

export class VillageScene{
 /** @param {any} world */
 constructor(world){
  this.world=world;this.signs=new Group();world.scene.add(this.signs);
  /** @type {Map<string,Sprite>} */this.markers=new Map();
  /** @type {Map<number,Group>} */this.crates=new Map();
  /** @type {Array<{id:string,n:number,path:Point[],age:number}>} */this.tours=[];
  /** @type {Map<string,{site:Site,parts:any[]}>} */this.active=new Map();
  /** @type {Array<{who:string,x:number,z:number}>} */this.locals=[];
  /** @type {Place[]} */this.places=[];
  this.visited=new Set();this.pinned=new Set();this.paintedAt=0;
 }
 /** @param {string} key @param {string} entity @param {string} label @param {Point} point @param {number} y @param {number} [size] */
 sign(key,entity,label,point,y,size=.39){
  this.visited.add(key);
  let marker=this.markers.get(key);
  if(marker&&marker.userData.text!==label){this.drop(key,marker);marker=undefined;}
  if(!marker){
   const pin=key.startsWith('plot.'),nameplate=key.startsWith('sign.');
   const canvas=document.createElement('canvas');canvas.width=pin?80:320;canvas.height=80;
   const ctx=canvas.getContext('2d');if(!ctx)return;
   if(pin){
    ctx.fillStyle='#ffeb99';ctx.beginPath();ctx.arc(40,34,33,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.moveTo(23,54);ctx.lineTo(57,54);ctx.lineTo(40,79);ctx.fill();
    ctx.fillStyle='#164333';ctx.beginPath();ctx.arc(40,34,27,0,Math.PI*2);ctx.fill();
    ctx.font='bold 36px Segoe UI, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fffbe1';ctx.fillText(label,40,33,44);
   }else{
   ctx.fillStyle='#6a4225';ctx.fillRect(0,0,320,80);
   ctx.fillStyle='#fae9b9';ctx.fillRect(6,6,308,68);
   ctx.fillStyle='#244231';ctx.font='bold 36px Segoe UI, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(label,160,37,290);
   }
   const map=new CanvasTexture(canvas);map.colorSpace=SRGBColorSpace;
   marker=new Sprite(new SpriteMaterial({map,depthWrite:false,depthTest:!pin&&!nameplate,toneMapped:false}));
   marker.userData.text=label;
   if(pin){marker.center.set(.5,0);marker.renderOrder=12;}
   if(nameplate)marker.renderOrder=11;
   this.signs.add(marker);this.markers.set(key,marker);
  }
  marker.userData.entityId=entity;marker.position.set(point.x,y,point.z);marker.scale.set(key.startsWith('plot.')?size:size*4,size,1);
 }
 /** @param {string} key @param {Sprite} marker */
 drop(key,marker){
  marker.material.map?.dispose();marker.material.dispose();marker.removeFromParent();this.markers.delete(key);
 }
 /** @param {number[]} ids @param {Farm} s */
 pinBeds(ids,s){
  const wanted=new Set(ids.map(id=>'plot.'+id));
  for(const key of this.pinned)if(!wanted.has(key)){
   const sprite=this.markers.get(key);if(sprite)this.drop(key,sprite);
  }
  this.pinned=wanted;
  for(const id of ids){
   const p=this.world.items.get('bed.'+id),crop=s.plots.find(b=>b.id===id)?.crop;
   if(!p)continue;
   const h=crop?crop.type==='corn'?1.64:crop.type==='tomato'?1.14:.54:.21;
   this.sign('plot.'+id,p.id,String(id+1),p,h,ids.length<=3?.59:.46);
  }
 }
 /** @param {Farm} s @param {Place[]} items */
 sync(s,items){
  this.places=items;this.visited.clear();this.active.clear();this.tours.length=0;this.locals.length=0;
  this.paintedAt=performance.now()/1000;
  const rows=Math.ceil(s.plots.length/6),market=items.find(it=>it.kind==='market');
  for(let row=0;row<rows;row++){
   const at=basketPoint(items,row);if(!at)continue;
   let crate=this.crates.get(row);
   if(!crate){
    const model=/** @type {Group} */(this.world.template('props',['crate']));
    model.scale.setScalar(.56);model.traverse(node=>{node.userData.entityId='basket.'+row;});
    this.signs.add(model);this.crates.set(row,model);crate=model;
   }
   crate.position.set(at.x,.151,at.z);
   const amount=s.inventory.reduce((n,l)=>n+(l.sourceId.startsWith('bed.')&&Math.floor(Number(l.sourceId.slice(4))/6)===row?l.quantity:0),0);
   const ready=s.plots.filter(p=>Math.floor(p.id/6)===row&&cropReady(p.crop)).length;
   if(amount||ready)this.sign('basket.'+row,'basket.'+row,amount?'× '+amount:'✓ '+ready,at,.78,.29);
  }
  for(const [r,crate] of this.crates)if(r>=rows){this.world.discard(crate);this.crates.delete(r);}
  if(market){
   const event=calendar(s.tick);
   const orders=s.orders.filter(o=>!o.completed).length;
   const lot=s.inventory.find(it=>it.quality>0&&it.value3000>0);
   const price=lot?quoteLot(s,lot.id)?.price:COZY_GOODS.lettuce.price;
   const label=lot?'▣':'🥬';
   this.sign('orders',market.id,(event.fair?event.fair.icon+' ':'')+'☰ '+orders+'   '+label+' ◉ '+price,worldPoint(market,-2.52,2.7),1.63,.57);
  }
  for(const t of s.village?.sites??[]){
   const group=this.world.entities.get(t.id),item=items.find(p=>p.id===t.id);
   if(!group||!item)continue;
   appearance(group,t,s,this.world);
   if(t.kind==='sign')this.sign('sign.'+t.id,t.id,t.label||'MyFarmTwin',worldPoint(item,0,0),1.31,.37);
   if(['hive','ducks','aqua','hydro','greenhouse'].includes(t.kind)){
    /** @type {any[]} */const parts=[];
    group.traverse((/** @type {any} */node)=>{if(/^(?:(?:bee|duck)_\d+|flow|tilapia)(?:_\d+)?$/.test(node.name))parts.push(node);});
    this.active.set(t.id,{site:t,parts});
   }
   if(t.kind==='gazebo'&&t.active)this.tours.push({id:t.id,n:t.feed,path:guestRoute(s,t.id),age:s.tick-t.work});
  }
  for(const who of people){
   const kind=neighbors[who].site;
   const site=kind==='garden'?items.find(p=>p.id==='bed.5'):items.find(p=>p.kind===kind);
   if(!site)continue;
   const local=kind==='garden'?[1.58,-1.12]:kind==='barn'?[-3.1,4.44]:kind==='pond'?[3.94,5.5]:kind==='market'?[-3.95,1.5]:[-1.21,.21];
   const p=worldPoint(site,local[0],local[1]);
   this.locals.push({who,...p});
   this.sign('npc.'+who,'person.'+who,neighbors[who].name,p,2.22,.35);
  }
  for(const [key,sprite] of this.markers)if(!this.visited.has(key)&&!this.pinned.has(key))this.drop(key,sprite);
 }
 /** @param {Point} p @param {string} who @param {number} phase @param {boolean} moving */
 resident(p,who,phase,moving){
  const life=this.world.life;
  if(!life?.visible(p.x,p.z)||this.world.farmTraffic?.onRoad(p,.6))return;
  const color=new Color(neighbors[who]?.color||'#e4a54c').getHex();
  const {x,z}=p,skin=0xb6744b,hair=0x31251c;
  const scarf=who==='sari'||who==='rini';
  life.piece(life.parts,color,x,1.03,z,.34,.45,.234);
  life.piece(life.parts,skin,x,1.554,z,.203,.247,.215);
  life.piece(life.parts,scarf?color:hair,x,1.712,z-.017,.221,.137,.23);
  if(who==='tono'||who==='danu')life.piece(life.parts,0xeed789,x,1.779,z,.354,.083,.34);
  if(who==='chief')life.piece(life.parts,hair,x,1.82,z,.209,.118,.207);
  for(const side of [-1,1]){
   const step=moving?Math.sin(phase)*.48:0;
   life.piece(life.parts,0x404c54,x+.128*side,.416,z+side*step*.37,.121,.438,.14);
   life.piece(life.parts,skin,x+.301*side,1.077,z+.07,.084,.291,.11,0,side*(.154+Math.sin(phase)*.11));
   life.piece(life.parts,hair,x+.083*side,1.55,z+.186,.024,.032,.021);
  }
 }
 /** @param {number} time @param {boolean} reduced */
 animate(time,reduced){
  const t=reduced?0:time;
  this.signs.visible=!this.world.interiorId&&!this.world.photographing;
  for(const [key,entry] of this.markers){
   const d=entry.position.distanceTo(this.world.camera.position);
   entry.visible=!this.world.placing&&d<(key.startsWith('npc')?14:28);
  }
  for(const local of this.locals)this.resident(local,local.who,t,false);
  for(const tour of this.tours){
   const route=tour.path;
   if(route.length<2||tour.age>=3)continue;
   for(let i=0;i<tour.n;i++){
    const progress=Math.max(0,Math.min(.999,(tour.age+(reduced?0:Math.min(1,(t-this.paintedAt)/12)))/3-.016*i));
    const f=(route.length-1)*progress,a=route[Math.floor(f)],b=route[Math.ceil(f)],u=f%1;
    this.resident({x:a.x*(1-u)+b.x*u+.31*i,z:a.z*(1-u)+b.z*u},'visitor',t*6+i,!reduced);
   }
  }
  for(const [id,{site,parts}] of this.active){
   const loc=this.world.items.get(id);
   if(!loc||!this.world.life.visible(loc.x,loc.z))continue;
   for(const part of parts){
    const index=Number(part.name.split('_')[1]||0),a=t*.47+index*Math.PI;
    if(part.name.startsWith('duck_')){
     part.position.set(.5+.84*Math.cos(a),.26+Math.sin(t*3+index)*.019,.16+.73*Math.sin(a));
     part.rotation.y=-a-Math.PI/2;
    }else if(part.name.startsWith('bee_')){
     part.visible=site.on&&site.water>0;
     part.position.set(.61*Math.cos(t*3.6+index),.84+.43*Math.cos(t*1.1+index),.56+.23*Math.sin(t*4+index));
    }else if(/^tilapia(?:_\d+)?$/.test(part.name)){
     part.position.set(1+.3*Math.cos(t),.24+.2*site.water/waterLimit(site),.18+.31*Math.sin(t));
     part.rotation.y=-t-Math.PI/2;
    }else if(part.visible){
     const tx=site.kind==='greenhouse'?1.48:site.kind==='aqua'?1.02:.94;
     const dx=site.kind==='greenhouse'?-.52:site.kind==='aqua'?-.76:-.62;
     const path=[[tx,.64,.18],[tx,.64,-.72],[tx,1.23,-.72],[.08,1.23,-.96],[dx,1.23,-.78],[dx,site.kind==='greenhouse'?.28:1.04,.7],[tx,.71,.7],[tx,.64,.18]];
     const u=(t*3.25)%7,k=Math.floor(u);
     part.position.fromArray(path[k].map((v,i)=>v+(path[k+1][i]-v)*(u-k)));
    }
   }
  }
 }
 dispose(){
  for(const [k,sprite] of this.markers)this.drop(k,sprite);
  this.signs.removeFromParent();this.crates.clear();this.active.clear();
 }
}
