// All dimensions are in the enclosure's own GLB frame. Animal forward is +X.
// Slots are fixed per pen and follower, so a stall cannot be claimed twice.
/** @param {string} model @param {number} index @param {string} activity */
export function gaitScale(model,index,activity){
 if(activity!=='walk')return 1;
 const speed=penSlot(model,index).speed;
 return speed/(model==='chicken'?.62:model==='cow'?.62:model==='goatKid'?.52:.72);
}
const goats=[[-3.15,-3.47],[3.15,-3.47],[-3.15,-1.93],[3.15,-1.93],[-3.15,-.55],[3.15,-.55],[-3.15,.65],[3.15,.65],[-2.72,2.22],[2.72,2.22],[-2.72,3.56]];
const hens=[[-2.82,.55],[2.82,.55],[-1.45,-1.07],[1.45,-1.07],[-1.45,2.04],[1.45,2.04],[-2.7,-1.75],[2.7,-1.75],[-.47,-1.69],[.47,-1.69],[-.4,1.9],[.4,1.9]];
/** @param {number} t */
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
/** @param {number} x @param {number} z @param {number} y @param {number} heading @param {string} clip */
function pose(x,z,y,heading,clip='idle'){return {x,z,y,heading,clip,reverse:false};}

/** @param {string} model @param {number} i */
export function penSlot(model,i){
 const side=i%2?1:-1;
 if(model==='cow'){
  const x=side*3.38,z=(Math.floor(i/2)-1)*2.2;
  return {x,z,y:.038,tx:side*2.18,tz:z,speed:.48,action:side<0?'eat':'drink',slot:'stall.'+i};
 }
 if(model==='chicken'){
  const [x,z]=hens[i%hens.length];
  // Three separate approach lanes per circular pan. The beak reaches the
  // annulus, while the chest and feet stay outside the pan.
  const seat=Math.floor(i/2),cx=1.45*side;
  const tx=seat===0?cx+side*.45:seat<=2?cx:x;
  const tz=seat===0?.55:seat===1?.1:seat===2?1:z+.28;
  return {x,z,y:.035,tx,tz,speed:.63,action:i<6?(side<0?'eat':'drink'):'',slot:'hen.'+i};
 }
 const [x,z]=goats[i%goats.length];
 const feed=z< -1.15,water=z>1.35;
 const small=model==='goatKid';
 // A kid stays beside its own parent in the same pen. The cross rails
 // forbid travelling from one compartment to another.
 const tx=feed?side*(small?2.21:2.34):water?side*(small?4.03:3.94):x-side*.41;
 return {x,z,y:Math.abs(z)<1?.379:.342,tx,tz:water?2.8+(z<2.8?-.24:.24):z,speed:small?.64:.48,
  action:feed?'eat':water?'drink':'',slot:'goat.'+i};
}

/** @param {string} model @param {number} i @param {number} time
 * @param {{clip:string,start:number}|null} event @param {boolean} fed @param {boolean} watered */
export function animalPose(model,i,time,event,fed,watered){
 if(model==='fish'){
  const phase=time*(.14+i%5*.016)+i*2.39996;
  const rx=1.54+(i%7)*.46,rz=1.1+(i%6)*.38;
  const dt=event?.clip==='eat'?time-event.start-(i%5)*.19:-1;
  const response=i%4!==3&&dt>0?ease(dt/2.5)*(1-ease((dt-4.6)/3)):0;
  const tx=1.52*Math.cos(i*2.39996+time*.53),tz=2.74+Math.sin(i*2.39996+time*.53)*.51;
  const x=rx*Math.cos(phase)*(1-response)+tx*response;
  const z=rz*Math.sin(phase)*(1-response)+tz*response;
  const heading=-Math.atan2(rz*Math.cos(phase)*(1-response)+(tz-z+.33*Math.cos(i*2.39996+time*.53))*response,
    -rx*Math.sin(phase)*(1-response)+(tx-x-.97*Math.sin(i*2.39996+time*.53))*response);
  return pose(x,z,.181+.031*Math.sin(time*.7+i)+.03*response,heading,'swim');
 }
 const a=penSlot(model,i);
 const facing=-Math.atan2(a.tz-a.z,a.tx-a.x);
 const enabled=a.action==='eat'?fed:a.action==='drink'?watered:false;
 const lag=.14+(i%5)*.19+(model==='goatKid'?.43:0);
 const walk=Math.hypot(a.tx-a.x,a.tz-a.z)/a.speed;
 const duration=walk*2+3.45;
 const elapsed=event&&a.action===event.clip?time-event.start-lag:Infinity;
 const routine=(time+(model==='goatKid'?Math.max(0,i-2)*4.1-.5:i*4.1)+40)%40;
 const t=Number.isFinite(elapsed)?elapsed:routine;
 if(t<0||t>duration)return pose(a.x,a.z,a.y,facing,routine>31?'rest':'idle');
 const travel=t<walk?t/walk:1-Math.max(0,t-walk-3.45)/walk;
 const moving=t<walk||t>walk+3.45;
 const clip=moving?'walk':enabled?a.action:'idle';
 // The approach and short backward steps use the same gait in reverse.
 const position=pose(a.x+(a.tx-a.x)*travel,a.z+(a.tz-a.z)*travel,a.y,facing,clip);
 position.reverse=t>walk+3.45;
 return position;
}

/** @param {{x:number,z:number,rotation:number}} item @param {ReturnType<typeof pose>} local */
export function farmPose(item,local){
 const cs=Math.cos(item.rotation),sn=Math.sin(item.rotation);
 return {...local,x:item.x+local.x*cs+local.z*sn,z:item.z+local.z*cs-local.x*sn,heading:local.heading+item.rotation};
}
