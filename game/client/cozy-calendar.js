import {WorkerRoutes,groundPoint} from './cozy-worker-routes.js';
import {VILLAGE_CATALOG} from './cozy-catalog.js';
/** @typedef {import('./cozy-domain.js').CozyState} Farm */
/** @typedef {{name:string,site:string,dialogue:[string,string],goods:[string,number][],color:string,bonus:number}} Customer */
/** @type {Record<string,Customer>} */
export const neighbors={
 sari:{name:'Bu Sari',site:'warung',dialogue:['Ada telur dadar hangat untuk pelanggan saya?','A warm omelet for the breakfast crowd?'],goods:[['omelet',1],['coconutMilk',1],['duckEgg',2]],color:'#c54a32',bonus:6},
 danu:{name:'Pak Danu',site:'pond',dialogue:['Kita bungkus nila untuk dibawa ke kota.','Let’s pack fish for the town market.'],goods:[['fishPack',1],['fish',500],['grill',1]],color:'#226e95',bonus:7},
 rini:{name:'Bu Rini',site:'barn',dialogue:['Saya siapkan es untuk hasil susu hari ini.','I have ice ready for today’s dairy.'],goods:[['milkPack',1],['milk',1000],['yoghurt',1],['cheese',1]],color:'#8a526d',bonus:5},
 tono:{name:'Pak Tono',site:'garden',dialogue:['Tukar hasil kebunmu dengan bekal tanam berikutnya.','Trade your harvest for the next planting.'],goods:[['lettuce',3],['flour',1],['feedPack',1],['sauce',1]],color:'#96702d',bonus:4},
 chief:{name:'Pak Kepala Desa',site:'market',dialogue:['Ayo siapkan jamuan untuk tamu desa.','Let’s prepare a feast for our village guests.'],goods:[['honey',1],['juice',1],['jam',1],['veggie',1],['oil',1]],color:'#375d44',bonus:6}
};
export const people=Object.keys(neighbors);
/** @param {number} n */
export function relation(n){return n>=3?2:n>=1?1:0;}
/** @param {Farm} s */
export function specialist(s){
 const v=s.village,turn=v?.served??0,day=Math.floor(s.tick/24);
 const person=v?.customer||people[(day+turn)%people.length],client=neighbors[person];
 const [good,amount]=client.goods[(v?.offer??0)%client.goods.length];
 return {person,client,good,amount,bonus:client.bonus,id:person+'.'+good+'.'+day+'.'+turn};
}
/** @typedef {{label:[string,string],good:string,amount:number,bonus:number,period:number,icon:string}} Fair */
/** @type {Record<string,Fair>} */
export const fairs={
 independence:{label:['17 Agustus','Independence Day'],good:'corn',amount:2,bonus:17,period:365,icon:'🇮🇩'},
 culinary:{label:['Festival kuliner','Food festival'],good:'omelet',amount:1,bonus:10,period:21,icon:'🍳'},
 harvest:{label:['Festival panen','Harvest festival'],good:'tomato',amount:5,bonus:11,period:14,icon:'🍅'},
 contest:{label:['Lomba pertanian','Growers’ contest'],good:'veggie',amount:1,bonus:12,period:10,icon:'🏆'},
 restaurant:{label:['Pesanan restoran','Restaurant request'],good:'grill',amount:1,bonus:9,period:7,icon:'🍽'},
 morning:{label:['Pasar Pagi','Morning market'],good:'lettuce',amount:3,bonus:6,period:3,icon:'☀'}
};
/** Simulation year has 365 days and begins January 1 at game day 1.
 * @param {number} tick */
export function calendar(tick){
 const day=Math.floor(tick/24)+1,doy=(day-1)%365+1,hour=tick%24;
 const date=new Date(Date.UTC(2025,0,doy));
 const month=date.getUTCMonth()+1;
 const active=Object.keys(fairs).filter(k=>k==='independence'?doy===229:day%fairs[k].period===0&&(k!=='morning'||hour>=6&&hour<12));
 const id=active[0]||'';
 return {day,hour,date:date.getUTCDate(),month,year:Math.floor((day-1)/365)+1,wet:month<5||month>=11,
  id,fair:fairs[id],active,nextMorning:day+(day%3===0&&hour<6?0:3-day%3)};
}
/** @param {Farm} s @param {string} id */
export function guestRoute(s,id){
 const start={x:0,y:0,z:33.3};
 const items=s.layout.items,site=items.find(p=>p.id===id&&p.kind==='gazebo');
 if(!site)return [];
 const routes=new WorkerRoutes(items,!!s.house?.level,{clearance:.4,fences:true});
 const stop=groundPoint(site,0,2.72);
 if(!routes.clear(start,start)||!routes.clear(stop,stop))return [];
 const outward=routes.route(start,stop);
 const last=outward.at(-1);
 if(!last||Math.hypot(last.x-stop.x,last.z-stop.z)>.1)return [];
 const points=[start,...outward];
 const attraction=items.find(p=>['lotus','jasmine','hive','warung','greenhouse'].includes(p.kind));
 if(attraction){
  const next=groundPoint(attraction,0,VILLAGE_CATALOG[attraction.kind].access[1]+.4);
  const path=routes.route(stop,next),end=path.at(-1);
  if(end&&Math.hypot(end.x-next.x,end.z-next.z)<.1)points.push(...path);
 }
 return [...points,...points.slice(0,-1).reverse()];
}
