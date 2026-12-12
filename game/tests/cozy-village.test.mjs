import assert from 'node:assert/strict';
import test from 'node:test';
import {createCozyState,dispatchCozy,validateCozyState,readCozyState,houseSalesCoins,COZY_GOODS} from '../client/cozy-domain.js';
import {findPlacement} from '../client/cozy-placement.js';
import {newKinds,orchard,modules,VILLAGE_CATALOG} from '../client/cozy-catalog.js';
import {village,productSlots,moduleReason,waterLimit,production} from '../client/cozy-village.js';
import {RECIPES,ingredients,recipeQuote} from '../client/cozy-products.js';
import {specialist,calendar,fairs,people,neighbors,guestRoute} from '../client/cozy-calendar.js';
import {CozySession} from '../client/cozy-storage.js';

function start(){
 const s=createCozyState();s.coins=5000;s.water=1000;
 return s;
}
const clone=s=>JSON.parse(JSON.stringify(s));
const site=(s,id)=>s.village.sites.find(t=>t.id===id);
function run(s,type,args={}){
 const res=dispatchCozy(s,{type,...args});
 assert.ok(res.ok,JSON.stringify([type,args,res.error]));
 Object.assign(s,res.state);
 return res.id;
}
function wantFailure(s,type,error,args={}){
 const before=clone(s),res=dispatchCozy(s,{type,...args});
 assert.equal(res.error,error);assert.equal(res.ok,false);
 assert.deepEqual(before,s);assert.equal(s,res.state);
}
function command(s,action,id,choice,quantity){
 return {action,id,choice,quantity,expected:s.revision};
}
function doIt(s,...args){return run(s,'village',command(s,...args));}
function reject(s,error,...args){wantFailure(s,'village',error,command(s,...args));}
const at=(x,z,rotation=0)=>({x,z,rotation});
function buy(s,kind){
 const p=findPlacement(s,kind,'preview');
 assert.ok(p,kind);
 return run(s,'build',{kind,transform:at(p.x,p.z,p.rotation)});
}
function advance(s,hours){while(hours>0){const n=Math.min(168,hours);run(s,'advance',{hours:n});hours-=n;}}
function stock(s,type,quantity,quality=1,sourceId='qa'){
 const good=COZY_GOODS[type];
 s.inventory.push({id:'lot.'+s.nextLot++,type,quantity,quality,sourceId,value3000:Math.floor(quantity*good.price*quality*3000/good.scale)});
}
function roundTrip(s){assert.deepEqual(readCozyState(clone(s)),s);}
function befriend(s){
 for(let i=0;i<3;i++){
  stock(s,'omelet',1);doIt(s,'offer',undefined,'sari',1);
  doIt(s,'trade',undefined,specialist(s).id);
 }
}

for(const kind of newKinds)test('site '+kind+' can be previewed, owned and moved in four rotations without extra cost',()=>{
 const s=start(),def=VILLAGE_CATALOG[kind];
 if(kind==='twins'){
  wantFailure(s,'build','lockedGift',{kind,transform:at(3,2)});
  befriend(s);
 }
 const initial=clone(s);
 const candidate=findPlacement(s,kind,'preview');
 assert.ok(candidate);assert.deepEqual(initial,s);
 wantFailure(s,'build','layoutOutsideFarm',{kind,transform:at(60,60)});
 wantFailure(s,'build','layoutOccupied',{kind,transform:at(-4,14)});
 const id=buy(s,kind);assert.equal(initial.coins-s.coins,def.price);
 const snapshot=clone(site(s,id));
 for(const turn of def.turns){
  run(s,'move',{id,transform:at(5,3,turn*Math.PI/180)});
  roundTrip(s);assert.deepEqual(site(s,id),snapshot);
 }
 doIt(s,'paint',id,undefined,3);assert.equal(site(s,id).color,2);
 if(kind==='sign'){
  doIt(s,'name',id,'<b>Melati</b>');
  assert.equal(site(s,id).label,'<b>Melati</b>');
  reject(s,'badName','name',id,'x'.repeat(25));
 }
 assert.equal(s.coins,initial.coins-def.price);
 roundTrip(s);
});
test('water: capture, overflow, shutoff, transfer, tank capacity and reserve',()=>{
 const s=start(),tank=buy(s,'tank'),rain=buy(s,'catchment');buy(s,'pump');
 run(s,'irrigation',{prepare:false,reserve:40});
 s.weather='rainy';const startL=s.water;doIt(s,'fill',tank,undefined,500);
 assert.equal(site(s,tank).water,240);reject(s,'waterFull','fill',tank);
 advance(s,16);
 assert.equal(site(s,rain).water,80);assert.equal(s.village.overflow,16);
 doIt(s,'drain',tank,undefined,50);
 doIt(s,'toggle',rain);advance(s,1);
 assert.equal(site(s,tank).water,190);assert.equal(s.village.overflow,22);
 doIt(s,'toggle',rain);advance(s,1);
 assert.equal(site(s,tank).water,240);
 assert.equal(startL+18*6-s.village.overflow,s.water+site(s,tank).water+site(s,rain).water);
 s.water=40;doIt(s,'drain',tank,undefined,5);doIt(s,'fill',tank,undefined,5);
 reject(s,'waterFull','fill',tank);roundTrip(s);
});
test('compost is consumed exactly once, silos can partially fill ducks and other livestock',()=>{
 const s=start(),bin=buy(s,'composter'),duck=buy(s,'ducks'),silo=buy(s,'silo');
 stock(s,'tomato',1);doIt(s,'compost',bin,'tomato');advance(s,7);
 reject(s,'notReady','fertilize',bin,undefined,1);advance(s,1);
 doIt(s,'fertilize',bin,undefined,1);
 run(s,'plant',{crop:'lettuce',plot:0});run(s,'water',{plot:0});
 doIt(s,'supply',silo);doIt(s,'dispense',silo,duck,120);
 doIt(s,'fill',duck,undefined,20);
 const coop=run(s,'start',{kind:'coop'});
 doIt(s,'dispense',silo,coop,200);
 assert.equal(site(s,silo).feed,1680);
 advance(s,12);assert.equal(site(s,duck).stock,2);
 doIt(s,'take',duck,undefined,1);assert.equal(site(s,duck).stock,1);
 advance(s,5);run(s,'harvest',{plot:0});assert.deepEqual(s.village.prepared,[]);
 run(s,'sellAll');assert.equal(houseSalesCoins(s),33);
 roundTrip(s);
});
for(const kind of [...Object.keys(orchard),'hive'])test(kind+' bears bounded yields with water, late collection and a rest period',()=>{
 const s=start(),id=buy(s,kind),def=production(site(s,id));
 buy(s,'tree');buy(s,'banana');advance(s,48);assert.equal(site(s,id).work,0);
 doIt(s,'fill',id,undefined,24);advance(s,def.hours-1);reject(s,'notReady','take',id);
 advance(s,1);doIt(s,'take',id,undefined,12);
 reject(s,'notReady','take',id);
 assert.equal(s.inventory[0].type,def.good);assert.equal(s.inventory[0].quantity,def.count);
 run(s,'sellAll');assert.equal(houseSalesCoins(s),COZY_GOODS[def.good].price*def.count);
 advance(s,144);assert.ok(site(s,id).stock<=12);roundTrip(s);
});
test('one beehive or four give equal pollination and scenery alone never produces',()=>{
 const states=[];
 for(const n of [0,1,4]){
  const s=start(),id=buy(s,'orchardCoconut');
  doIt(s,'fill',id,undefined,24);
  for(let i=0;i<n;i++){const hive=buy(s,'hive');doIt(s,'fill',hive,undefined,24);}
  advance(s,39);states.push(site(s,id).stock);
 }
 assert.deepEqual(states,[0,4,4]);
});

for(const [id,recipe] of Object.entries(RECIPES))test('recipe '+id+' covers exact lots, short supply, quality, queue, capacity, reload and one sale',()=>{
 const s=start(),table=buy(s,recipe.kind);
 const needs=Object.entries(recipe.needs);
 for(const [type,n] of needs)if(n>1)stock(s,type,n-1,.92);
 reject(s,'ingredientsMissing','cook',table,id);
 for(const [type] of needs)stock(s,type,1,.99);
 const bad=clone(s);bad.inventory[0].quality=.25;
 reject(bad,'ingredientsMissing','cook',table,id);
 const mixed=recipeQuote(s,id);assert.ok(mixed.quality>=.92);
 const full=clone(s);
 for(let i=0;i<8;i++)stock(full,'jam',1,1,'artisan.old');
 reject(full,'storageFull','cook',table,id);
 full.inventory.pop();doIt(full,'cook',table,id);assert.equal(productSlots(full).used,8);
 buy(full,'warehouse');assert.equal(productSlots(full).capacity,20);roundTrip(full);
 const initial=s.coins,quote=recipeQuote(s,id);assert.ok(quote.margin>0);
 doIt(s,'cook',table,id);
 assert.equal(s.inventory.length,0);assert.equal(s.coins,initial-recipe.cost);assert.equal(houseSalesCoins(s),0);
 reject(s,'productionBusy','cook',table,id);
 reject(s,'invalidCommand','cancel',table,id);
 advance(s,recipe.hours-1);roundTrip(s);reject(s,'notReady','take',table);
 run(s,'move',{id:table,transform:at(12,7,Math.PI)});
 advance(s,1);roundTrip(s);doIt(s,'take',table);
 assert.equal(s.inventory[0].value3000,quote.price);
 reject(s,'notReady','take',table);
 if(id==='feedPack'){
  const farm=clone(s),silo=buy(farm,'silo');
  doIt(farm,'feedPack',silo);assert.equal(site(farm,silo).feed,2000);assert.equal(farm.inventory.length,0);
 }
 run(s,'sellAll');
 assert.equal(s.coins,initial-recipe.cost+quote.payout);assert.equal(houseSalesCoins(s),quote.payout);
 assert.equal(s.progression.credit3000,quote.price%3000);
 wantFailure(s,'sellAll','noProduce');roundTrip(s);
});
for(const [kind,mod] of Object.entries(modules))test('technology '+kind+' uses real power, fixed water and time with interruptions',()=>{
 const s=start(),id=buy(s,kind),tank=buy(s,'tank');
 reject(s,'noWater','startModule',id);
 doIt(s,'fill',tank,undefined,mod.litres-1);doIt(s,'fill',id,undefined,1);
 assert.ok(site(s,id).water<=waterLimit(site(s,id)));
 doIt(s,'startModule',id);reject(s,'productionBusy','startModule',id);
 s.weather='hot';advance(s,4);
 doIt(s,'toggle',id);const before=clone(site(s,id));advance(s,3);
 assert.deepEqual(site(s,id),before);assert.equal(moduleReason(s,site(s,id)),'off');
 run(s,'move',{id,transform:at(13,5,Math.PI)});doIt(s,'toggle',id);
 if(kind==='aqua'){
  advance(s,8);assert.equal(moduleReason(s,site(s,id)),'filter');
  const work=site(s,id).work;advance(s,1);assert.equal(site(s,id).work,work);
  doIt(s,'filter',id);
 }
 s.village.power=120;s.weather='rainy';
 const other=clone(s),remaining=mod.hours-site(s,id).work;
 advance(s,remaining);
 for(let i=0;i<remaining;i++)advance(other,1);
 assert.deepEqual(s.village,other.village);
 assert.equal(moduleReason(s,site(s,id)),'ready');
 assert.equal(site(s,tank).water,0);assert.equal(site(s,id).water,0);
 assert.equal(s.water,1000-mod.litres-Number(kind==='aqua'));
 roundTrip(s);doIt(s,'take',id);reject(s,'notReady','take',id);
 assert.equal(s.inventory[0].quantity,mod.crop);assert.equal(s.inventory[1]?.quantity??0,mod.fish);
 roundTrip(s);
});
test('low battery and protected water stop flow. Wind and solar allow a restart',()=>{
 const s=start(),id=buy(s,'aqua');
 doIt(s,'fill',id,undefined,8);doIt(s,'startModule',id);
 s.tick=22;s.village.power=0;advance(s,1);
 assert.equal(site(s,id).work,0);assert.equal(moduleReason(s,site(s,id)),'power');
 advance(s,2);assert.equal(site(s,id).work,1);
 const solar=buy(s,'solar');doIt(s,'priority',undefined,'tech');
 s.tick=31;s.weather='sunny';advance(s,2);assert.equal(site(s,id).work,3);
 doIt(s,'toggle',solar);advance(s,12);assert.equal(site(s,id).work,8);
 assert.equal(moduleReason(s,site(s,id)),'water');
 buy(s,'pump');s.water=40;run(s,'irrigation',{prepare:false,reserve:40});
 reject(s,'noWater','fill',id,undefined,1);roundTrip(s);
});
test('village requests are independent, friendship, awning and paired gift are earned once',()=>{
 const s=start(),original=clone(s.orders);
 for(const person of people){
  const client=neighbors[person];
  for(const [idx,[type,n]] of client.goods.entries()){
   doIt(s,'offer',undefined,person,idx+1);
   const {id}=specialist(s);reject(s,'ingredientsMissing','trade',undefined,id);
   stock(s,type,n);
   const request=command(s,'trade',undefined,id);
   run(s,'village',request);wantFailure(s,'village','staleCommand',request);
   assert.equal(s.village.friends[person],idx+1);roundTrip(s);
  }
 }
 assert.deepEqual(original,s.orders);assert.equal(s.village.gifts.filter(k=>k==='sari').length,1);
 buy(s,'twins');wantFailure(s,'build','farmFull',{kind:'twins',transform:at(-17,10)});
 assert.equal(s.village.claimed.filter(k=>k==='sari').length,1);
 roundTrip(s);
});
for(const [key,fair] of Object.entries(fairs))test('calendar '+key+' grants once per occurrence and returns independently',()=>{
 const s=start();let wins=0;
 for(let day=1;day<=760&&wins<2;day++){
  const tick=24*(day-1)+7;
  if(calendar(tick).id!==key)continue;
  s.tick=tick;stock(s,fair.good,fair.amount);
  const before=s.coins,value=ingredients(s,{[fair.good]:fair.amount}).value;
  doIt(s,'festival',undefined,key);
  assert.equal(s.coins-before,Math.floor(value/3000)+fair.bonus);
  reject(s,'orderMissing','festival',undefined,key);roundTrip(s);wins++;
 }
 assert.equal(wins,2);assert.deepEqual(s.village.souvenirs,[key]);
 assert.equal(calendar(228*24+6).date,17);
 assert.equal(calendar(228*24+6).month,8);
 assert.equal(calendar(20*24+6).id,'culinary');
 assert.equal(calendar(2*24+12).id,'');
});
test('tour guests need a clear route to return and a timely farewell, never pay silently',()=>{
 const s=start(),id=buy(s,'gazebo');buy(s,'jasmine');
 assert.ok(guestRoute(s,id).length>=3);
 reject(s,'visitorsFull','invite',id,undefined,4);
 const coins=s.coins;
 doIt(s,'invite',id,undefined,3);reject(s,'notReady','farewell',id);
 advance(s,4);roundTrip(s);
 assert.equal(s.coins,coins);doIt(s,'farewell',id);
 assert.equal(s.village.visits,3);assert.ok(s.village.gifts.includes('host'));
 reject(s,'visitorsFull','invite',id,undefined,1);
 const blocked=clone(s);blocked.layout.items.push({id:'obstacle',kind:'barn',x:0,z:33.3,rotation:0});
 assert.deepEqual(guestRoute(blocked,id),[]);
});
test('state fails closed on unknown, orphaned or oversized villages, duplicate IDs, binary flags and forged queue entries',()=>{
 const s=start(),table=buy(s,'warung');stock(s,'egg',2);doIt(s,'cook',table,'omelet');buy(s,'tank');
 const third=site(s,table);
 assert.ok(third.job);roundTrip(s);
 for(const damage of [
  v=>v.sites.pop(),v=>v.sites.push(v.sites[0]),v=>v.sites[0].water=-1,v=>v.sites[1].water=241,
  v=>v.sites[0].on=1,v=>v.sites[0].label='x'.repeat(25),v=>v.sites[0].job.recipe='unknown',
  v=>v.gifts.push('sari'),v=>v.customer='alien',v=>v.sites[0].job.finish=999,v=>v.sites[0].job.value=NaN,
  v=>v.bad=5,v=>v.priority='unlimited',v=>v.sites[0].job.quality=0]){
  const other=clone(s);damage(village(other));assert.throws(()=>validateCozyState(other));roundTrip(s);
 }
 const storage=new Map();
 const store={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 store.setItem('myfarmtwin.cozy.save.v2',JSON.stringify(s));
 const session=new CozySession(store);
 assert.equal(session.readOnly,false);
 assert.equal(session.command('advance',{hours:2}).ok,true);
 const fresh=new CozySession(store);assert.equal(fresh.state.village.sites[0].job.recipe,'omelet');
 assert.ok(fresh.command('village',command(fresh.state,'take',table)).ok);
 const end=new CozySession(store);
 assert.equal(end.state.inventory[0].type,'omelet');
 assert.equal(end.command('village',command(end.state,'take',table)).ok,false);
});
test('a year of simulated weather, crops, kitchen and peers resumes without clock drift',()=>{
 const s=start(),stove=buy(s,'warung'),module=buy(s,'hydro'),tank=buy(s,'tank');
 buy(s,'solar');buy(s,'catchment');buy(s,'orchardMango');
 stock(s,'egg',2);doIt(s,'cook',stove,'omelet');
 doIt(s,'fill',module,undefined,14);doIt(s,'fill',tank,undefined,45);
 doIt(s,'startModule',module);befriend(s);
 const first=clone(s),steps=clone(s);
 advance(first,120);for(let i=0;i<120;i++)advance(steps,1);
 assert.deepEqual({...steps,revision:0},{...first,revision:0});
 advance(first,24*370);
 roundTrip(first);
 assert.ok(calendar(first.tick).year>=2);
 assert.ok(first.village.overflow>0);
 assert.equal(first.village.friends.sari,3);
 assert.equal(first.village.gifts.filter(k=>k==='sari').length,1);
 const makeDisk=()=>{
  const map=new Map();
  return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 };
 const disk=makeDisk(),reader=new CozySession(disk);
 assert.ok(reader.importBundle(JSON.stringify({format:'MyFarmTwinCozyBackup',version:3,state:first})).ok);
 const restored=new CozySession(disk);
 assert.deepEqual(restored.state,first);
 const second=new CozySession(makeDisk());
 assert.ok(second.importBundle(restored.exportBundle()).ok);assert.deepEqual(second.state,restored.state);
 for(const id of [module,stove]){
  const args=command(restored.state,'take',id);
  assert.ok(restored.command('village',args).ok);
  assert.equal(restored.command('village',args).ok,false);
 }
 assert.equal(restored.state.inventory.filter(l=>l.type==='omelet').length,1);
 assert.equal(restored.state.inventory.filter(l=>l.type==='lettuce').length,1);
 assert.equal(restored.state.village.sites.find(t=>t.id===stove).job,null);
});
test('an old save cannot invent goods or orders introduced in version three',()=>{
 const s=createCozyState();s.version=2;delete s.irrigation;
 const fake=clone(s);stock(fake,'jam',1);
 assert.throws(()=>readCozyState(fake),/saveImportInvalid/);
 const order=clone(s);order.orders[0].needs={jam:1};
 assert.throws(()=>readCozyState(order),/saveImportInvalid/);
 assert.equal(readCozyState(s).version,3);
});
