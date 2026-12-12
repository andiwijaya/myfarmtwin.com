import test from 'node:test';
import assert from 'node:assert/strict';
import {pictures,changePhoto,ALBUM_KEY} from '../client/cozy-album.js';
import {lampObstructs} from '../client/cozy-farm-power.js';

function store(){
 const entries=new Map([['myfarmtwin.cozy.save.v2','untouched']]);
 return {getItem:k=>entries.get(k)??null,setItem:(k,v)=>entries.set(k,v)};
}
const photo={day:1,hour:9,image:'data:image/jpeg;base64,/9j/2Q=='};
test('local album limits, replacement, deletion, reload, stale edits and quota',()=>{
 const disk=store();
 let view=pictures(disk);
 for(let day=1;day<=12;day++)view=changePhoto(disk,view,day-1,{...photo,day});
 assert.throws(()=>changePhoto(disk,view,12,photo),/albumFull/);
 assert.throws(()=>changePhoto(disk,[],0,null),/albumChanged/);
 view=changePhoto(disk,view,11,photo);
 assert.deepEqual(view[11],photo);
 view=changePhoto(disk,view,0,null);assert.equal(view[0].day,2);
 assert.deepEqual(pictures(disk),view);
 for(const image of ['https://external.invalid','data:image/svg+xml;base64,AAAA',photo.image+'Z'.repeat(64000)]){
  assert.throws(()=>changePhoto(disk,view,1,{...photo,image}),/photoTooLarge/);
 }
 disk.setItem=()=>{throw Error('quota');};
 assert.throws(()=>changePhoto(disk,view,1,null),/quota/);
 assert.deepEqual(pictures(disk),view);
 assert.equal(disk.getItem('myfarmtwin.cozy.save.v2'),'untouched');
});
test('malformed album has no write path',()=>{
 const disk=store();disk.setItem(ALBUM_KEY,'[{}]');
 assert.throws(()=>pictures(disk),/albumInvalid/);
 assert.throws(()=>changePhoto(disk,[],0,photo),/albumInvalid/);
 assert.equal(disk.getItem(ALBUM_KEY),'[{}]');
});
test('streetlights clear the selected centre from every direction, never the opposite side',()=>{
 for(const [x,z] of [[1,0],[0,1],[-1,0],[0,-1]]){
  const eye={x:x*10,z:z*10,y:4},target={x:0,z:0,y:.5};
  assert.equal(lampObstructs(eye,target,{x:x*4,z:z*4,y:0}),true);
  assert.equal(lampObstructs({...eye,y:22},target,{x:x*4,z:z*4,y:0}),false);
  assert.equal(lampObstructs(eye,target,{x:-x*4,z:-z*4,y:0}),false);
  assert.equal(lampObstructs(eye,target,{x:z*4,z:x*4,y:0}),false);
 }
});
