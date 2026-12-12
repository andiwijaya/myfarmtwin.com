import {VILLAGE_CATALOG,isVillageKind,goals,orchard,modules} from './cozy-catalog.js';
import {RECIPES,ingredients,recipeQuote} from './cozy-products.js';
import {specialist,people,calendar,guestRoute,neighbors} from './cozy-calendar.js';
/** @typedef {import('./cozy-domain.js').CozyState} Farm */
/** @typedef {{recipe:string,finish:number,quality:number,value:number}} Job */
/** @typedef {{id:string,kind:string,color:number,label:string,water:number,feed:number,on:boolean,active:boolean,work:number,stock:number,filter:number,fish:number,job:Job|null}} Site */
/** @typedef {{sites:Site[],power:number,priority:string,overflow:number,prepared:number[],friends:Record<string,number>,customer:string,offer:number,served:number,lastFair:number,visits:number,products:number,cycles:number,gifts:string[],claimed:string[],souvenirs:string[]}} Village */
/** @typedef {{trans:(s:Farm,type:string,n:number)=>unknown,pay:(s:Farm,type:string,n:number)=>unknown,lot:(s:Farm,good:string,n:number,quality:number,source:string,value?:number)=>void,xp:(s:Farm,n:number)=>void}} Actions */
/** @returns {Village} */
export function newVillage(){
 return {sites:[],power:12,priority:'plants',overflow:0,prepared:[],friends:{sari:0,danu:0,rini:0,tono:0,chief:0},
  customer:'',offer:0,served:0,lastFair:0,visits:0,products:0,cycles:0,gifts:[],claimed:[],souvenirs:[]};
}
/** @param {Farm} s */
export function village(s){return s.village??(s.village=newVillage());}
/** @param {Farm} s @param {string} kind */
export function giftAvailable(s,kind){
 const v=s.village,key=VILLAGE_CATALOG[kind]?.gift;
 return Boolean(key&&v?.gifts.includes(key)&&!v.claimed.includes(key));
}
/** @param {Farm} s @param {string} id @param {string} kind */
export function placeSite(s,id,kind){
 const v=village(s);
 const key=VILLAGE_CATALOG[kind].gift;
 if(kind==='twins'&&!giftAvailable(s,kind))throw Error('lockedGift');
 if(giftAvailable(s,kind))v.claimed.push(key);
 v.sites.push({id,kind,color:0,label:'',water:0,feed:0,on:true,active:false,work:0,stock:0,filter:0,fish:0,job:null});
}
/** @param {Farm} s */
export function earnedBadges(s){
 const v=s.village;
 const conditions=[s.stats.harvested>0&&s.stats.planted>0,
  s.progression.startedKinds.length>0||!!v?.sites.some(t=>['ducks','hive'].includes(t.kind)),
  !!v?.products,!!v?.cycles,!!v?.visits];
 return goals.filter((_,i)=>conditions[i]);
}
/** @param {Farm} s @param {string} who */
export function friend(s,who){
 const v=village(s);v.friends[who]++;
 if(who==='sari'&&v.friends.sari>=3&&!v.gifts.includes('sari'))v.gifts.push('sari');
}
/** @param {Farm} s */
export function grantBadges(s){
 for(const key of earnedBadges(s))if(!s.village?.gifts.includes(key))village(s).gifts.push(key);
}
/** @param {Farm} s */
export function productSlots(s){
 const sites=s.village?.sites??[];
 const used=s.inventory.filter(l=>l.sourceId.startsWith('artisan.')).length+sites.filter(t=>t.job).length;
 return {used,capacity:8+sites.filter(t=>t.kind==='warehouse').length*12};
}
/** @param {Site} t */
export function waterLimit(t){
 if(t.kind==='tank')return 240;
 if(t.kind==='catchment')return 80;
 return modules[t.kind]?modules[t.kind].litres+8:24;
}
/** @param {Site} t */
export function production(t){
 if(orchard[t.kind])return orchard[t.kind];
 if(t.kind==='ducks')return {good:'duckEgg',hours:12,count:2};
 if(t.kind==='hive')return {good:'honey',hours:18,count:1};
 return null;
}
/** @param {Farm} s @param {Site} t */
export function moduleReason(s,t){
 const def=modules[t.kind];
 if(!t.active)return 'idle';
 if(!t.on)return 'off';
 if(t.work>=def.hours)return 'ready';
 if(t.kind==='aqua'&&t.filter>=12)return 'filter';
 if(t.water<1)return 'water';
 if((s.village?.power??0)<def.wh)return 'power';
 return 'running';
}
/** @param {Farm} s @param {number} amount */
function draw(s,amount){
 if(s.water-amount<s.irrigation.reserve)throw Error(s.water<amount?'noWater':'waterReserved');
 s.water-=amount;
}
/** @param {Farm} s @param {Village} v @param {Site} t */
function growModule(s,v,t){
 if(!t.active||t.work>=modules[t.kind].hours)return;
 const def=modules[t.kind];
 if(t.on&&t.water<1){
  const tank=v.sites.find(other=>other.kind==='tank'&&other.on&&other.water>=1);
  if(tank&&v.power>=def.wh&&!(t.kind==='aqua'&&t.filter>=12)){tank.water--;t.water++;}
 }
 if(moduleReason(s,t)!=='running')return;
 v.power-=def.wh;t.water--;t.work++;
 if(t.kind==='aqua'){t.filter++;t.fish=Math.min(500,50+25*t.work);}
}
/** @param {Farm} s @param {Village} v */
function rainAndPower(s,v){
 const light=s.tick%24>=6&&s.tick%24<18;
 // Existing wind turbine provides 1 Wh, its daylight panel another 2 Wh.
 const solar=v.sites.filter(t=>t.kind==='solar'&&t.on).length;
 const sunlight=light?(s.weather==='rainy'?1:2):0;
 v.power=Math.min(120,v.power+1+(solar+1)*sunlight);
 const rainy=s.weather==='rainy',wet=calendar(s.tick).wet;
 for(const t of v.sites)if(t.kind==='catchment'){
  if(rainy){
   const capture=wet?6:4;
   v.overflow+=Math.max(0,t.water+capture-waterLimit(t));
   t.water=Math.min(waterLimit(t),t.water+capture);
  }
  if(t.on&&t.water>0)for(const other of v.sites){
   if(other.kind!=='tank'||!other.on)continue;
   const n=Math.min(t.water,waterLimit(other)-other.water);t.water-=n;other.water+=n;
  }
 }
}
/** @param {Farm} s @param {() => number} irrigate */
export function develop(s,irrigate){
 const v=s.village;
 if(!v)return irrigate();
 rainAndPower(s,v);
 const hasGrid=v.sites.some(t=>!!modules[t.kind]||t.kind==='solar');
 function supply(){
  if(hasGrid&&villageState.power<1)return 0;
  const n=irrigate();
  if(n&&hasGrid)villageState.power--;
  return n;
 }
 const villageState=v;
 let used=v.priority==='plants'?supply():0;
 const pollinated=v.sites.some(t=>t.kind==='hive'&&t.on&&t.water>0&&t.stock<6);
 for(const t of v.sites){
  if(!t.on)continue;
  if(modules[t.kind]){growModule(s,v,t);continue;}
  if(t.kind==='composter'&&t.active){
   if(++t.work===8){t.active=false;t.stock++;t.work=0;}
   continue;
  }
  const def=production(t);
  if(!def||t.stock+def.count>12||!t.water)continue;
  if(t.kind==='ducks'){
   if(t.feed<10)continue;
   t.feed-=10;
  }
  const first=t.work===0;
  if(first||t.work%6===0)t.water--;
  t.work++;
  if(orchard[t.kind]&&pollinated&&t.work%12===0)t.work++;
  if(t.work>=def.hours){t.work=0;t.stock+=def.count;}
 }
 if(v.priority==='tech')used=supply();
 return used;
}
/** @param {Farm} s @param {any} c @param {Actions} api */
export function villageCommand(s,c,api){
 if(c.expected!==s.revision)throw Error('staleCommand');
 const v=village(s),q=c.quantity??1;
 if(!Number.isSafeInteger(q)||q<=0||q>20000)throw Error('invalidCommand');
 const key=c.action;
 if(key==='priority'){
  if(!['plants','tech'].includes(c.choice))throw Error('invalidCommand');
  v.priority=c.choice;return;
 }
 if(key==='offer'){
  if(!people.includes(c.choice)||!neighbors[c.choice].goods[q-1])throw Error('orderMissing');
  v.customer=c.choice;v.offer=q-1;return;
 }
 if(key==='trade'||key==='festival'){
  const request=specialist(s),festival=calendar(s.tick),event=key==='festival';
  const offer=event?festival.fair:request;
  if(!offer||event&&(v.lastFair>=festival.day||c.choice!==festival.id)||!event&&request.id!==c.choice)throw Error('orderMissing');
  const goods=ingredients(s,{[offer.good]:offer.amount},.001,true);
  api.pay(s,'order_revenue',goods.value+offer.bonus*3000);
  s.stats.orders++;s.stats.sold+=offer.amount/(['fish','milk'].includes(offer.good)?1000:1);
  if(event){
   v.lastFair=festival.day;
   if(!v.souvenirs.includes(festival.id))v.souvenirs.push(festival.id);
  }else{
   friend(s,request.person);v.served++;v.customer='';v.offer=0;
  }
  api.xp(s,15);return;
 }
 const t=v.sites.find(t=>t.id===c.id);
 if(!t)throw Error('facilityMissing');
 const kind=t.kind,tech=modules[kind],produce=production(t);
 if(key==='paint'){
  if(q>4)throw Error('invalidCommand');t.color=q-1;return;
 }
 if(key==='name'&&kind==='sign'){
  if(!validLabel(c.choice))throw Error('badName');
  t.label=c.choice.trim();return;
 }
 if(key==='toggle'&&['technology','water','grow','animals'].includes(VILLAGE_CATALOG[kind].category)){
  t.on=!t.on;return;
 }
 if(key==='fill'&&(tech||produce||kind==='tank')){
  const n=Math.min(q,waterLimit(t)-t.water,Math.floor(s.water-s.irrigation.reserve));
  if(n<1)throw Error(t.water>=waterLimit(t)?'waterFull':'noWater');
  draw(s,n);t.water+=n;return;
 }
 if(key==='drain'&&['tank','catchment'].includes(kind)){
  const n=Math.min(q,t.water,Math.floor(10000-s.water));
  if(n<1)throw Error('noWater');t.water-=n;s.water+=n;return;
 }
 if(['feedPack','supply','dispense'].includes(key)&&['ducks','silo'].includes(kind)){
  const capacity=kind==='ducks'?2000:20000;
  if(key==='supply'||key==='feedPack'){
   if(t.feed+2000>capacity)throw Error('feedFull');
   if(key==='feedPack')ingredients(s,{feedPack:1},.001,true);
   else api.trans(s,'feed_purchase',-5);
   t.feed+=2000;return;
  }
  if(kind!=='silo')throw Error('invalidCommand');
  const duck=v.sites.find(x=>x.id===c.choice&&x.kind==='ducks');
  const f=s.facilities.find(x=>x.id===c.choice&&['coop','goatShelter','pond','barn'].includes(x.kind));
  const n=Math.min(q,t.feed,duck?2000-duck.feed:f?1e9-f.feedStockG:0);
  if(n<1)throw Error(t.feed?'feedFull':'noFeed');
  if(duck)duck.feed+=n;
  if(f)f.feedStockG+=n;
  t.feed-=n;return;
 }
 if(kind==='composter'){
  if(key==='compost'){
   if(t.active||t.stock>=6)throw Error('capacity');
   if(!['lettuce','corn','tomato'].includes(c.choice))throw Error('ingredientsMissing');
   ingredients(s,{[c.choice]:1},.001,true);t.active=true;t.work=0;return;
  }
  if(key==='fertilize'){
   if(!t.stock||v.prepared.includes(q-1)||!s.plots.some(p=>p.id===q-1&&!p.crop))throw Error('notReady');
   v.prepared.push(q-1);t.stock--;return;
  }
 }
 if(key==='take'&&produce){
  if(!t.stock)throw Error('notReady');
  const n=Math.min(q,t.stock);
  api.lot(s,produce.good,n,1,t.id);t.stock-=n;s.stats.harvested+=n;api.xp(s,2);return;
 }
 if(['workbench','warung'].includes(kind)){
  if(key==='cook'){
   if(t.job)throw Error('productionBusy');
   const p=recipeQuote(s,c.choice);
   if(p.kind!==kind||p.missing)throw Error('ingredientsMissing');
   const slots=productSlots(s);
   if(slots.used>=slots.capacity)throw Error('storageFull');
   ingredients(s,p.needs,RECIPES[c.choice].quality,true);
   api.trans(s,'processing',-p.cost);
   t.job={recipe:c.choice,quality:p.quality,value:p.price,finish:s.tick+p.hours};return;
  }
  if(key==='take'){
   const job=t.job;
   if(!job||s.tick<job.finish)throw Error('notReady');
   if(s.inventory.length>=10000)throw Error('storageFull');
   api.lot(s,RECIPES[job.recipe].good,1,job.quality,'artisan.'+t.id,job.value);
   t.job=null;v.products++;s.stats.harvested++;api.xp(s,7);return;
  }
 }
 if(tech){
  if(key==='startModule'){
   if(t.active)throw Error('productionBusy');
   if(!s.seeds.lettuce)throw Error('noSeeds');
   if(!t.water)throw Error('noWater');
   api.trans(s,'module_start',-tech.price);s.seeds.lettuce--;
   t.active=true;t.work=0;t.fish=tech.fish?50:0;return;
  }
  if(key==='filter'&&kind==='aqua'){
   if(!t.filter)throw Error('alreadyClean');
   draw(s,1);t.filter=0;return;
  }
  if(key==='take'){
   if(!t.active||t.work<tech.hours)throw Error('notReady');
   api.lot(s,'lettuce',tech.crop,1,t.id);
   if(tech.fish)api.lot(s,'fish',t.fish,1,t.id);
   t.active=false;t.work=0;t.fish=0;v.cycles++;
   s.stats.harvested+=tech.crop+tech.fish/1000;api.xp(s,10);return;
  }
 }
 if(kind==='gazebo'){
  const day=calendar(s.tick).day;
  if(key==='invite'){
   if(t.active||t.stock>=day||q>3)throw Error('visitorsFull');
   if(!guestRoute(s,t.id).length)throw Error('layoutAccess');
   t.work=s.tick;t.stock=day;t.feed=q;t.active=true;return;
  }
  if(key==='farewell'){
   if(!t.active||s.tick<t.work+3)throw Error('notReady');
   if(!guestRoute(s,t.id).length)throw Error('layoutAccess');
   v.visits+=t.feed;api.xp(s,3*t.feed);
   t.feed=0;t.active=false;t.work=0;return;
  }
 }
 throw Error('invalidCommand');
}
/** @param {any} x */
function validLabel(x){return typeof x==='string'&&x.length<=24&&!/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/.test(x);}
/** @param {unknown} condition */
function valid(condition){if(!condition)throw Error('saveImportInvalid');}
/** @param {any} obj @param {string} keys */
function shape(obj,keys){
 valid(obj&&typeof obj==='object'&&Object.getPrototypeOf(obj)===Object.prototype&&
  Object.keys(obj).sort().join(' ')===keys.split(' ').sort().join(' ')&&
  Object.values(Object.getOwnPropertyDescriptors(obj)).every(v=>!v.get&&!v.set));
}
/** @param {number} n @param {number} [max] */
function int(n,max=1e12){valid(Number.isSafeInteger(n)&&n>=0&&n<=max);}
/** @param {any[]} values @param {any[]} allowed */
function subset(values,allowed){
 valid(Array.isArray(values)&&values.length<=allowed.length&&new Set(values).size===values.length&&
  Reflect.ownKeys(values).length===values.length+1&&values.every(k=>allowed.includes(k)));
}
/** @param {Farm} s */
export function validateVillage(s){
 const owned=s.layout.items.filter(p=>isVillageKind(p.kind));
 if(!Object.hasOwn(s,'village')){valid(!owned.length);return;}
 const v=/** @type {Village} */(s.village);
 shape(v,Object.keys(newVillage()).join(' '));
 int(v.power,120);int(v.served);int(v.lastFair,calendar(s.tick).day);int(v.visits);int(v.products);int(v.cycles);int(v.overflow);
 valid(['plants','tech'].includes(v.priority));
 shape(v.friends,people.join(' '));
 for(const person of people)int(v.friends[person]);
 valid(v.customer===''||people.includes(v.customer));int(v.offer,v.customer?neighbors[v.customer].goods.length-1:0);
 valid(v.served<=Object.values(v.friends).reduce((sum,n)=>sum+n,0));
 subset(v.prepared,s.plots.map(p=>p.id));
 subset(v.gifts,[...goals,'sari']);subset(v.claimed,v.gifts);
 valid((v.friends.sari>=3)===v.gifts.includes('sari'));
 valid(owned.some(p=>p.kind==='twins')===v.claimed.includes('sari'));
 subset(v.souvenirs,['independence','culinary','harvest','contest','restaurant','morning']);
 valid(Array.isArray(v.sites)&&v.sites.length===owned.length&&new Set(v.sites.map(t=>t?.id)).size===owned.length);
 for(const t of v.sites){
  shape(t,'id kind color label water feed on active work stock filter fish job');
  valid(owned.some(p=>p.id===t.id&&p.kind===t.kind));
  valid(validLabel(t.label)&&(t.kind==='sign'||!t.label));
  valid(typeof t.active==='boolean'&&typeof t.on==='boolean');
  int(t.color,3);
  const def=modules[t.kind],prod=production(t),guest=t.kind==='gazebo',bin=t.kind==='composter';
  int(t.water,prod||def||['tank','catchment'].includes(t.kind)?waterLimit(t):0);
  int(t.feed,guest?3:t.kind==='silo'?20000:t.kind==='ducks'?2000:0);
  int(t.stock,guest?calendar(s.tick).day:bin?6:prod?12:0);
  int(t.work,guest?s.tick:bin?7:def?def.hours:prod?prod.hours-1:0);
  int(t.filter,t.kind==='aqua'?12:0);int(t.fish,def?.fish??0);
  valid(t.active?!!def||guest||bin:prod||t.work===0);
  if(t.kind==='aqua')valid(t.fish===(t.active?50+25*t.work:0));
  if(guest)valid(t.active===!!t.feed);
  if(t.job!==null){
   const j=t.job;
   shape(j,'recipe finish quality value');
   valid(Object.hasOwn(RECIPES,j.recipe)&&RECIPES[j.recipe].kind===t.kind);
   int(j.finish,s.tick+RECIPES[j.recipe].hours);int(j.value,1e12);
   valid(j.value>0&&Number.isFinite(j.quality)&&j.quality>=RECIPES[j.recipe].quality-1e-8&&j.quality<=1);
  }
 }
 const slots=productSlots(s);valid(slots.used<=slots.capacity);
}
