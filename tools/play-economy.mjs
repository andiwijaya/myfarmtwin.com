// Repeatable comparison. No clock, test-only commands or save overrides in the game.
import assert from 'node:assert/strict';
import {createCozyState,dispatchCozy,readCozyState,houseSalesCoins,COZY_GOODS,COZY_SUPPLIES,quoteAnimal} from '../game/client/cozy-domain.js';
import {findPlacement} from '../game/client/cozy-placement.js';
import {RECIPES} from '../game/client/cozy-products.js';
import {VILLAGE_CATALOG} from '../game/client/cozy-catalog.js';
import {pathToFileURL} from 'node:url';

const round=x=>Math.round(1000*x)/1000;
export function simulate(route,seed){
 let s=createCozyState();
 s.seed=seed;s.rng=seed;
 const start=s.tick,initial=s.coins,balances=[],purchases={};
 let water=0,houseAt=null,paidBackAt=null;
 function doIt(type,props={}){
  const previous=s,cmd={type,...props},result=dispatchCozy(s,cmd);
  assert.ok(result.ok,JSON.stringify({route,seed,at:s.tick,cmd,error:result.error}));
  s=result.state;
  water+=Math.max(0,previous.water-s.water);
  if(previous.coins>s.coins)purchases[type]=(purchases[type]??0)+previous.coins-s.coins;
  return result.id;
 }
 function add(kind){
  const {x,z,rotation}=findPlacement(s,kind,'preview');
  return doIt('build',{kind,transform:{x,z,rotation}});
 }
 const vil=(action,id,choice,quantity)=>doIt('village',{action,id,choice,quantity,expected:s.revision});
 const batch=(task,plots=[0,1])=>doIt('batch',{task,crop:'lettuce',plots,expected:s.revision});
 const get=id=>s.facilities.find(f=>f.id===id);
 const soil=['garden','mixed'].includes(route),hens=['livestock','kitchen','mixed'].includes(route);
 const chicken=hens&&doIt('start',{kind:'coop'});
 const pond=route==='fish'&&doIt('start',{kind:'pond'});
 const kitchen=['kitchen','mixed'].includes(route)&&add('warung');
 const rack=['technology','mixed'].includes(route)&&add('hydro');
 const equipment=initial-s.coins;
 const sell=()=>{
  if(s.inventory.length)doIt('sellAll');
  if(paidBackAt===null&&s.coins>=initial&&s.stats.income>0)paidBackAt=s.tick-start;
  if(houseAt===null&&houseSalesCoins(s)>=50){
   houseAt=s.tick-start;
   add('house');
  }
 };
 function care(facility){
  if(!facility)return;
  let f=get(facility);
  if(f.cleanliness<=93)doIt('clean',{facility});
  if(f.kind==='pond'&&!f.animals.length)doIt('buyAnimal',{facility});
  f=get(facility);
  const need=COZY_SUPPLIES[f.kind].demand*24*f.animals.reduce((n,a)=>n+a.count,0);
  if(f.feedG<need){
   if(f.feedG+f.feedStockG<need)doIt('buyFeed',{facility});
   doIt('feed',{facility});
  }
  if(f.kind==='coop'&&f.waterMl<1000)doIt('waterFacility',{facility});
 }
 for(let day=1;day<=30;day++){
  if(s.water<85&&route!=='fish')doIt('refill');
  care(chicken);care(pond);
  const seeds=Number(soil)*2+Number(!!rack);
  if(s.seeds.lettuce<seeds)doIt('buySeed',{crop:'lettuce',quantity:seeds-s.seeds.lettuce});
  if(soil){
   batch('plant');
   const dry=s.plots.slice(0,2).filter(p=>p.soilWaterMm<35).map(p=>p.id);
   if(dry.length)batch('water',dry);
  }
  if(rack){vil('fill',rack,undefined,14);vil('startModule',rack);}
  doIt('advance',{hours:18});
  if(soil)batch('harvest');
  if(rack)vil('take',rack);
  if(pond&&get(pond).animals.some(a=>a.massG>=500))doIt('collect',{facility:pond});
  if(chicken&&get(chicken).pending)doIt('collect',{facility:chicken});
  if(kitchen){
   for(let i=0;i<3;i++){
    vil('cook',kitchen,'omelet');doIt('advance',{hours:2});vil('take',kitchen);
   }
  }else{
   sell();doIt('advance',{hours:6});
  }
  if(chicken&&get(chicken).pending)doIt('collect',{facility:chicken});
  sell();
  assert.deepEqual(readCozyState(JSON.parse(JSON.stringify(s))),s);
  assert.ok(!dispatchCozy(s,{type:'sellAll'}).ok);
  balances.push(s.coins);
 }
 assert.equal(s.tick-start,720);assert.ok(houseAt!==null&&paidBackAt!==null);
 const net=s.coins-initial+50;
 return {route,seed,hours:720,houseAt,equipment,paidBackAt,water:round(water),net,perHour:round(net/720),
  perSharedLitre:water>0?round(net/water):null,balances,purchases,earned:s.stats.income,final:s.coins};
}
export function recovery(){
 let s=createCozyState();
 const run=(type,args={})=>{
  const v=dispatchCozy(s,{type,...args});assert.ok(v.ok,type+' '+v.error);s=v.state;return v.id;
 };
 const facility=run('start',{kind:'goatShelter'});
 for(const {id:animal} of [...s.facilities.find(f=>f.id===facility).animals]){
  const quote=quoteAnimal(s,facility,animal);
  run('sellAnimal',{facility,animal,quote});
 }
 const emptied=s.coins;
 assert.equal(s.facilities.find(f=>f.id===facility).animals.length,0);
 // Separate zero-balance boundary, without the optional tutorial.
 s=createCozyState();s.water=0;s.coins=0;
 for(const kind of Object.keys(s.seeds))s.seeds[kind]=0;
 run('recovery');assert.equal(dispatchCozy(s,{type:'recovery'}).ok,false);
 run('plant',{plot:0,crop:'lettuce'});run('water',{plot:0});run('advance',{hours:18});
 run('harvest',{plot:0});run('sellAll');assert.equal(s.coins,24);
 return {emptiedGoatStarterBalance:emptied,reliefCost:0,after18h:s.coins};
}
export function report(){
 const runs=[];
 for(const seed of [7,1057,20261212])for(const route of ['garden','livestock','fish','kitchen','technology','mixed'])runs.push(simulate(route,seed));
 return {runs,recovery:recovery(),goods:COZY_GOODS,recipes:RECIPES,buildings:Object.fromEntries(Object.entries(VILLAGE_CATALOG).map(([k,v])=>[k,v.price]))};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(report(),null,2));
