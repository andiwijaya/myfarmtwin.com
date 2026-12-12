import {Color,DynamicDrawUsage,InstancedMesh,MeshBasicMaterial,MeshStandardMaterial,Object3D} from 'three';
import {farmPose} from './cozy-habitat.js';
/** @typedef {{id:string,kind:string,rotation:number,x:number,z:number}} Site */
/** @typedef {{id:string,type:string,start:number}} Motion */
/** @param {Site} item @param {number} x @param {number} z */
function at(item,x,z){return farmPose(item,{x,z,heading:0,y:0,clip:'',reverse:false});}

/** Shared small shapes for birds, pets, insects, drops, water and ground shadows. */
export class FarmLife{
 /** @param {any} world */
 constructor(world){
  this.world=world;
  const props=world.models.get('props').scene;
  this.parts=new InstancedMesh(props.getObjectByName('droplet_template').geometry.clone(),new MeshStandardMaterial({roughness:.84,flatShading:true}),480);
  this.ripples=new InstancedMesh(props.getObjectByName('ripple_template').geometry.clone(),new MeshBasicMaterial({transparent:true,opacity:.6,depthWrite:false}),64);
  this.tools=[this.parts,this.ripples];
  for(const mesh of this.tools){
   mesh.userData.glbAsset=world.manifest.assets.props.url;mesh.count=0;mesh.instanceMatrix.setUsage(DynamicDrawUsage);mesh.frustumCulled=false;world.scene.add(mesh);
  }
  this.scratch=new Object3D();this.color=new Color();
  /** @type {Motion[]} */this.events=[];
  /** @type {Site[]} */this.ponds=[];
  /** @type {Site|undefined} */this.market=undefined;
  this.time=6;this.weather='sunny';this.pay=-10;
 }
 /** @param {any} s @param {Site[]} sites */
 sync(s,sites){
  this.ponds=sites.filter(it=>it.kind==='pond');
  this.market=sites.find(it=>it.kind==='market');
  this.time=s.tick%24;this.weather=s.weather;
 }
 /** @param {string} type @param {string[]} ids */
 celebrate(type,ids){
  const start=performance.now()/1000;
  if(/sell|order|trade/i.test(type))this.pay=start;
  for(const id of ids.slice(0,24)){
   this.events.push({type,id,start});
   if(this.events.length>32)this.events.shift();
  }
 }
 /** @param {InstancedMesh} mesh @param {number} color @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h @param {number} d @param {number} [rot] @param {number} [tilt] */
 piece(mesh,color,x,y,z,w,h,d,rot=0,tilt=0){
  if(mesh.count>=mesh.instanceMatrix.count)return;
  const obj=this.scratch;
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,rot,tilt,'YXZ');obj.updateMatrix();
  mesh.setMatrixAt(mesh.count,obj.matrix);mesh.setColorAt(mesh.count++,this.color.setHex(color));
 }
 /** @param {number} x @param {number} z */
 visible(x,z){const pos=this.world.camera.position;return Math.hypot(x-pos.x,z-pos.z)<(this.world.quality==='low'?15:this.world.quality==='balanced'?24:54);}
 /** @param {number} t @param {boolean} reduce */
 update(t,reduce){
  const light=['low','balanced'].includes(this.world.quality),night=this.time>=18||this.time<6;
  const {sin,cos,PI}=Math,m=this.parts,r=this.ripples;
  r.count=0;m.count=0;
  this.events=this.events.filter(row=>t-row.start<1.28);
  if(!reduce){
   for(const event of this.events){
    const item=this.world.items.get(event.id);
    if(!item)continue;
    const p=t-event.start;
    if(p<0)continue;
    if(event.type==='harvest'){
     const target=this.world.basketFor?.(item)??at(item,1.24,.61);
     const q=Math.min(1,p);
     this.piece(m,0x7fbd47,item.x+(target.x-item.x)*q,.25+sin(PI*q)*1.07+.19*q,item.z+(target.z-item.z)*q,.19,.16,.18,p*4);
    }else if(p<.52){
     for(let i=0;i<(light?4:8);i++){
      const q=p/.52,water=event.type==='water';
      this.piece(m,water?0x75dcff:0xe6af4b,item.x+.65*q*cos(i*2.4),.17+.64*(1-q*q),item.z+.78*q*sin(i*2.4),.045,.075,.045);
     }
    }
   }
   for(const pond of this.ponds){
    const focused=this.world.currentView===pond.id;
    if(!focused&&!this.visible(pond.x,pond.z))continue;
    const owner=this.world.entities.get(pond.id);
    if(owner?.userData.aeratorOn)for(let i=0;i<(light?4:10);i++){
     const q=(t*1.9+i*.381)%1,a=at(pond,2.7+.62*cos(2.4*i),1.75+.71*sin(i*2.4));
     this.piece(m,0xe2fbf2,a.x,.545+.21*sin(q*PI),a.z,.044,.064,.044);
    }
    let fish=0;
    for(const actor of this.world.animals.values()){
     if(actor.facilityId!==pond.id)continue;
     const pos=actor.group.position,scale=actor.group.scale.x;
     if(fish++<(light?12:42)){
      const angle=actor.group.rotation.y;
      this.piece(m,0x153f39,pos.x,.099,pos.z,.26*scale,.011,.09*scale,angle);
      if(focused&&fish<=(light?6:12)){
       // A glint on the dorsal fin and a tapering wake follow real fish, including on Low.
       const wake=(t*.83+fish*.38)%1;
       this.piece(m,0xf0ca79,pos.x,pos.y+.095*scale,pos.z,.142*scale,.023*scale,.049*scale,angle);
       if(wake<.78){
        const tail=(.21+.25*wake)*scale;
        this.piece(r,0xb3e8dd,pos.x-cos(angle)*tail,.537,pos.z+sin(angle)*tail,(.09+.18*wake)*scale,1,(.06+.13*wake)*scale,angle);
       }
      }
     }
     const dt=t-(actor.override?.start??-100);
     if(actor.override?.clip==='eat'&&dt>=0&&dt<5&&fish<=12){
      const a=at(pond,cos(fish*2.4)*1.23,2.79+.51*sin(fish*2.4));
      if(dt<3.7)this.piece(m,0xe4b765,a.x,.55+Math.max(0,1-dt*2),a.z,.041,.036,.041);
      const size=.02+((dt+fish*.21)%.98)*.39;
      this.piece(r,0xd6fbe7,a.x,.539,a.z,size,1,size);
     }
    }
    for(let i=0;i<4;i++){
     const q=(t*.36+i*.241)%1,a=at(pond,-3+i*1.5,Math.sin(i*6.8)*2.1);
     this.piece(r,0xaddfdb,a.x,.538,a.z,.08+q*.44,1,.08+q*.24);
    }
   }
   if(!this.world.interiorId)this.wildlife(t,night,light);
  }
  this.world.hamlet?.animate(t,reduce);
  if(this.market){
   const tr=this.world.farmTraffic,loading=tr?.phase==='loading';
   const handoff=loading?1-Math.abs(tr.wait/2.05-1):0;
   const pulse=reduce?0:Math.max(0,Math.sin(Math.max(0,Math.min(1,t-this.pay))*PI),handoff);
   const scale=at(this.market,-.24,1.6);
   this.piece(m,0xd4a953,scale.x,1.22-pulse*.066,scale.z,.34,.045,.27);
   const nod=at(this.market,-.47,.65);
   this.piece(m,0x468f76,nod.x,.99,nod.z,.285,.51,.22);
   this.piece(m,0xc18a5e,nod.x,1.57-pulse*.09,nod.z,.204,.243,.2);
   this.piece(m,0xe2bf75,nod.x,1.78-pulse*.09,nod.z,.37,.11,.37);
   for(const side of [-1,1]){
    const hand=at(this.market,-.43+side*.264,1.02+pulse*.15);
    this.piece(m,0xc18a5e,hand.x,1.14+.13*pulse,hand.z,.092,.101,.34,this.market.rotation);
   }
   const crate=this.world.entities.get(this.market.id)?.getObjectByName('order_crate');
   if(crate){crate.visible=!tr?.loaded;crate.position.y=pulse*.19;}
  }
  for(const mesh of this.tools){
   mesh.visible=mesh.count>0;
   if(mesh.visible){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
  }
 }
 /** @param {number} t @param {boolean} night @param {boolean} light */
 wildlife(t,night,light){
  const m=this.parts,{sin,cos}=Math;
  for(let i=0;i<(light?6:22);i++){
   const bird=i%5===0,dragonfly=i%3===1,pond=dragonfly&&this.ponds[0];
   const x=pond?pond.x+cos(t*.63+i)*3.4:cos(i*3.2+t*(bird?.18:.04))*(bird?23:30);
   const z=pond?pond.z+sin(t*.73+i)*3:sin(i*3.2+t*(bird?.18:.04))*(bird?21:26);
   if(!this.visible(x,z)||this.weather==='rainy'&&i%3)continue;
   const y=(night?.9:bird?6.5:1.1)+sin(t*1.6+i)*.38;
   if(night){this.piece(m,0xffef57,x,y,z,.052,.049,.05);continue;}
   const w=bird?.265:.075,h=bird?.08:.034;
   this.piece(m,bird?0x53473d:0x475747,x,y,z,h,h,w);
   for(const k of [-1,1])this.piece(m,bird?0xf2eee1:dragonfly?0x5bc5dc:0xff9b39,x+k*w*.83,y+.036,z,w,.021,h*1.5,0,k*sin(t*(bird?6:16)+i)*.62);
  }
  // Short routes in the verge. Those on a passing truck's lane stay out of view.
  for(let i=0;i<3;i++){
   const frog=i===2,cat=i===1,s=frog?.11:cat?.23:.31;
   const x=i*16-17+sin(t*.24+i)*1.4,z=frog?25.6:-25.7;
   if(!this.visible(x,z)||this.world.farmTraffic?.onRoad({x,z},1.25))continue;
   const dir=cos(t*.24+i)>0?1:-1,y=s*(frog?.6+Math.max(0,sin(t*2))*2:1.03);
   const color=frog?0x7c9c3f:cat?0xe49343:0x935737;
   this.piece(m,color,x,y,z,s,s*.56,s*.51);
   this.piece(m,color,x+s*.74*dir,y+s*.43,z,s*.54,s*.56,s*.55);
   for(const k of [-1,1]){
    this.piece(m,frog?0xecc858:color,x+s*.69*dir,y+s*(cat?.98:.81),z+k*s*.31,s*.2,s*(cat?.38:.25),s*.15);
    for(const side of [-1,1])this.piece(m,color,x+s*.56*side,y-s*.47,z+k*s*.24,s*.15,s*.61,s*.14,0,.25*sin(t*6)*k*side);
   }
   if(!frog)this.piece(m,color,x-s*dir,y+s*.52,z,.065,s*.84,.055,sin(t*2.6),dir*.51);
  }
 }
 dispose(){
  for(const mesh of this.tools){mesh.removeFromParent();mesh.dispose();mesh.material.dispose();mesh.geometry.dispose();}
 }
}
