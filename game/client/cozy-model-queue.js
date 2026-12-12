import {newKinds} from './cozy-catalog.js';
// The marketplace, workers, road, staff lodge and power station are visible
// from an empty farm. An unowned animal facility is never required for those.
const enclosures = new Map([
 ['barn',['barn','cow']],
 ['coop',['coop','chicken']],
 ['pond',['pond','fish']],
 ['goatShelter',['goatShelter','goat','goatKid']]
]);
for(const kind of newKinds)enclosures.set(kind,['village']);
const optional = new Set([...enclosures.values()].flat());

/** @param {Record<string,any>} catalog @param {string[]} owned */
export function initialModels(catalog,owned){
 const needed=new Set(owned.flatMap(kind=>enclosures.get(kind)??[]));
 return Object.keys(catalog).filter(id=>!optional.has(id)||needed.has(id));
}

/** @param {string} kind */
export function facilityModels(kind){return enclosures.get(kind)??[];}

/** Deduplicates requests including far variants. Permit retry after a failure. */
export class ModelQueue {
 /** @type {Map<string,Promise<void>>} */
 pending=new Map();
 /** @type {Array<()=>void>} */
 waiting=[];
 count=0;
 stopped=false;
 /** @param {Record<string,any>} catalog
  * @param {Map<string,any>} models
  * @param {(url:string)=>Promise<any>} load
  * @param {(asset:any)=>void} release */
 constructor(catalog,models,load,release) {
  this.catalog=catalog;
  this.models=models;
  this.load=load;
  this.release=release;
 }
 /** @param {string[]} keys */
 expand(keys){
  return [...new Set(keys.flatMap(id=>this.catalog[id]?.lod?.far?[id,id+':far']:[id]))];
 }
 /** @param {string[]} keys @param {((ready:number,total:number)=>void)} [progress] */
 async ensure(keys,progress){
  const names=this.expand(keys);
  let ready=0;
  await Promise.all(names.map(async key=>{
   if(!this.models.has(key)){
    let job=this.pending.get(key);
    if(!job){
     job=this.fetchModel(key).finally(()=>this.pending.delete(key));
     this.pending.set(key,job);
    }
    await job;
   }
   if(!this.stopped)progress?.(++ready,names.length);
  }));
 }
 /** @param {string} key */
 async fetchModel(key){
  if(this.count<3)this.count++;
  else await new Promise(resolve=>this.waiting.push(()=>resolve(undefined)));
  try{
   if(this.stopped)return;
   const entry=key.endsWith(':far')?this.catalog[key.slice(0,-4)]?.lod?.far:this.catalog[key];
   if(!entry)throw Error('Missing model '+key);
   const asset=await this.load(entry.url+'?v='+entry.sha256.slice(0,16));
   if(this.stopped)this.release(asset);
   else this.models.set(key,asset);
  }finally{
   const next=this.waiting.shift();
   if(next)next();else this.count--;
  }
 }
 dispose(){this.stopped=true;}
}
