import {M,group,box,round,beam,blade,lathe,crate,sack,material} from './cozy-world-common.mjs';
import {VILLAGE_CATALOG,orchard,modules} from '../../game/client/cozy-catalog.js';

const colors={
 brick:M.terracotta,jade:M.teal,cream:M.plaster,fruit:M.yellow,straw:M.straw,
 glass:material('greenhouse glass',0xc2e8d7,{opacity:.24,double:true}),
 sun:material('lit lantern',0xffd47d),dark:material('charcoal',0x322c28),
 water:material('clear cistern',0x2aacae,{opacity:.72}),blue:material('solar cells',0x24436c)
};
const {sin,cos,PI}=Math;
export function createVillage(far=false){
 const root=group(null,'desa'),detail=far?6:14;
 for(const [kind,def] of Object.entries(VILLAGE_CATALOG)){
  const it=group(root,def.model),w=def.width,d=def.depth;
  const trim=group(it,'accent');
  const stock=group(it,'produce');
  const part=(name,m,x,y,z,a,b,c,parent=it)=>box(parent,name,m,x,y,z,a,b,c);
  const globe=(name,m,x,y,z,a,b=a,c=a,parent=it)=>round(parent,name,m,x,y,z,a,b,c,detail);
  const pole=(m,x,z,h,r=.055,parent=it)=>beam(parent,'post',m,[x,0,z],[x,h,z],r,far?5:10);
  const ring=(parent,name,m,x,y,z,r,h,t=.055)=>{
   const g=group(parent,name,[x,y,z]);
   lathe(g,'rim',m,[[r-t,0],[r,0],[r,h],[r-t,h],[r-t,0]],far?8:24);
   return g;
  };
  function roof(y,rise,mat=M.terracotta){
   for(const k of [-1,1]){
    const len=Math.hypot(w*.46,rise);
    const panel=part('roof',mat,k*w*.23,y+rise*.5,0,len,.089,d*.94,trim);
    panel.rotation.z=-k*Math.atan2(rise,w*.46);
    if(!far)for(let i=-5;i<=5;i++){
     beam(trim,'roof_lath',M.bamboo,[0,y+rise+.067,i*d*.087],[k*w*.456,y+.065,i*d*.087],.022,6);
    }
    for(const j of [-1,1])pole(M.timber,k*w*.39,j*d*.395,y+.12,.073);
   }
   part('ridge',M.timber,0,y+rise+.05,0,.13,.11,d*.965);
  }
  function tank(x,z,r,h){
   ring(it,'vessel',colors.glass,x,.11,z,r,h);
   for(const off of [.08,h-.04])ring(it,'tank_band',M.teal,x,.11+off,z,r+.037,.065);
   part('base',M.concrete,x,.075,z,r*2,.15,r*2);
   const liquid=group(it,'reservoir',[x,.14,z]);
   beam(liquid,'fill',colors.water,[0,0,0],[0,h-.05,0],r-.068,far?8:24);
   const float=group(it,'float',[x,.14,z]);globe('bob',M.yellow,0,.01,0,.08,.06,.08,float);
   part('valve',M.redEnamel,x,.28,z+r,.26,.09,.09,trim);
  }
  function basket(x,z){
   ring(it,'woven',M.bamboo,x,.015,z,.34,.44);
   if(!far)for(let n=1;n<6;n++)ring(it,'woven_row',M.timber,x,n*.07,z,.35,.012);
   for(let i=-1;i<=1;i++)globe('vegetables',M.leafLight,x+.17*i,.45,z,.122,.115,.124,stock);
  }
  if(orchard[kind]){
   const fruit=orchard[kind].good;
   const palm=['bananaFruit','papaya','coconut'].includes(fruit),h=palm?(fruit==='coconut'?3.45:2.32):1.93;
   const trunk=group(it,'sapling');
   for(let i=0;i<(far?1:9);i++){
    const n=far?1:9;
    beam(trunk,'bark',palm?M.bamboo:M.timber,[.105*sin(i/n*2.5),i*h/n,0],[.105*sin((i+1)/n*2.5),(i+1)*h/n,0],.142-i/n*.063,far?6:11,.135-(i+1)/n*.06);
   }
   for(let i=0;i<(far?5:11);i++){
    const a=i*2.4,y=h+.16*cos(a*3),r=w*.44;
    if(palm){
     const count=far?1:4;
     for(let n=0;n<count;n++)blade(trunk,'frond',i%3?M.leaf:M.leafLight,[0,y,0],
      [r*cos(a+n*.11),y+.38*sin(i)-.33,r*sin(a+n*.11)],far?.27:.135,.46,far?3:9);
    }else{
     beam(trunk,'fork',M.timber,[0,h*.59,0],[cos(a)*.77,y,sin(a)*.77],.047,6,.03);
     globe('crown',i%3?M.leaf:M.leafLight,cos(a)*.74,y+.37,sin(a)*.74,w*.19,.66,w*.18,trunk);
    }
    if(i<7){
     const x=cos(a)*(palm?.27:w*.31),z=sin(a)*(palm?.27:w*.31);
     const mat=fruit==='orange'||fruit==='papaya'?M.terracotta:fruit==='avocado'?M.green:fruit==='coconut'?M.bamboo:M.yellow;
     globe(fruit,mat,x,h-.18+.21*sin(i),z,.13,palm?.227:.155,.128,stock);
    }
   }
  }else if(kind==='tank')tank(0,0,.89,1.98);
  else if(kind==='catchment'){
   tank(0,.05,.69,.89);
   for(const k of [-1,1]){
    pole(M.timber,k*1.16,-.46,1.86);
    part('rain_wing',M.zincDetailed,k*.68,1.72,0,1.43,.07,1.8,trim).rotation.z=k*.27;
   }
   part('gutter',M.teal,0,1.48,0,.16,.11,1.76);
  }else if(kind==='silo'){
   ring(it,'grain_bin',M.zincDetailed,0,.12,0,.895,2.35);
   lathe(trim,'silo_cap',M.teal,[[0,2.96],[.96,2.39],[.96,2.34],[0,2.91]],far?9:30);
   for(const x of [-.2,.2])pole(M.steel,x,.92,2.52,.022);
   if(!far)for(let i=1;i<=11;i++)part('ladder',M.steel,0,.2*i,.92,.44,.034,.042);
   part('spout',M.timber,0,.42,.94,.23,.32,.14);
  }else if(kind==='composter'||kind==='hive'){
   const hive=kind==='hive',a=hive?1.1:1.38;
   for(const k of [-1,1])for(const z of [-.46,.46])pole(M.timber,k*.45,z,1);
   for(let i=0;i<4;i++)part('slat',i%2?M.straw:M.bamboo,0,.26+i*.22,0,a,.206,1.12);
   part('lid',hive?M.teal:M.terracotta,0,1.09,0,a+.12,.12,1.22,trim);
   part('door',colors.dark,0,.44,.567,.48,.078,.04);
   if(hive)for(let i=0;i<4;i++){
    const bee=group(it,'bee_'+i,[0,.48,.64]);
    globe('bee',M.yellow,0,0,0,.042,.029,.04,bee);
    if(!far)for(const k of [-1,1])globe('wing',M.cream,k*.037,.028,0,.03,.012,.027,bee);
   }
   else globe('mulch',M.soil,0,1.165,0,.46,.12,.38,stock);
  }else if(kind==='ducks'){
   globe('pool',colors.water,.52,.057,.06,1.39,.12,1.37);
   part('pen',M.straw,-1.23,.465,-.96,1.45,.93,1.26);
   part('awning',M.terracotta,-1.23,1.012,-.96,1.73,.128,1.48,trim).rotation.x=.15;
   part('entrance',M.dark,-1.23,.36,-.31,.61,.74,.06);
   for(const k of [-1,1]){
    for(const j of [-1,1])pole(M.timber,k*2,j*1.81,.72);
    for(const h of [.23,.5]){
     part('fence',M.bamboo,k*2,h,0,.075,.087,3.67);
     part('rail',M.bamboo,0,h,k*1.81,4,.087,.075);
    }
   }
   for(let i=0;i<2;i++){
    const duck=group(it,'duck_'+i,[.58,.25,.05]);
    globe('body',M.cream,0,0,0,.29,.185,.175,duck);
    globe('breast',M.cream,.17,.13,0,.12,.21,.12,duck);
    globe('head',i?M.cream:M.teal,.22,.31,0,.137,.137,.137,duck);
    globe('bill',M.beak,.38,.293,0,.116,.043,.078,duck);
    if(!far)for(const k of [-1,1])globe('eye',M.eye,.28,.33,.111*k,.019,.019,.019,duck);
    globe('egg',M.cream,-1.49+i*.25,.093,.31,.079,.12,.084,stock);
   }
  }else if(kind==='solar'){
   for(const x of [-.88,.88])pole(M.steel,x,0,.94);
   const panel=group(it,'photovoltaics',[0,1,0]);panel.rotation.x=.45;
   part('frame',M.steel,0,0,0,2.85,.095,1.87,panel);
   const n=far?1:6;
   for(let i=0;i<n;i++)for(let j=0;j<(far?1:4);j++)part('cell',colors.blue,((i+.5)/n-.5)*2.81,.059,far?0:(j-1.5)*.45,2.71/n,.027,far?1.76:.435,panel);
  }
  else if(modules[kind]){
   const glass=kind==='greenhouse',aqua=kind==='aqua',h=glass?.28:1.04;
   if(glass){
    roof(1.94,.69,colors.glass);
    for(const k of [-1,1]){
     part('glazed_wall',colors.glass,k*1.9,1,0,.04,1.91,3.27);
     for(let j=-2;j<3;j++)pole(M.steel,k*1.87,j*.79,1.98,.034);
    }
    part('seedbed',M.soil,-.42,.138,0,2.67,.28,2.56);
   }
   const dx=glass?-.52:aqua?-.76:-.62;
   if(!glass){
    for(const k of [-1,1]){
     pole(M.steel,dx+k*.74,.71,h);pole(M.steel,dx+k*.74,-.71,h);
     part('beam',M.steel,dx,h-.11,k*.71,1.65,.09,.11);
     part('tray',M.plaster,dx+k*.43,h,0,.59,.18,1.76);
    }
   }
   const crops=group(it,'lettuce',[dx,h,0]);
   for(let i=0;i<6;i++){
    const x=i%2?.43:-.43,z=(Math.floor(i/2)-1)*.52;
    if(!glass){
     globe('netpot',M.dark,x,.055,z,.108,.12,.108,crops);
     for(let j=-1;j<=1;j++)beam(crops,'root',M.cream,[x,.02,z],[x+j*.07,-.34,z+j*.04],.013,5,.005);
    }
    for(let j=0;j<(far?1:6);j++){
     const leaf=globe('lettuce_heart',j%2?M.leaf:M.leafLight,x+.09*cos(j*2.4),.221,z+.09*sin(j*2.4),.13,.19,.118,crops);
     leaf.rotation.z=sin(j*2.4)*.92;leaf.rotation.x=cos(j*2.4)*.92;
    }
   }
   const tx=glass?1.48:aqua?1.02:.94;
   tank(tx,.18,aqua?.78:.55,.66);
   part('pump',M.teal,tx,.4,-.72,.42,.47,.42);
   part('filter',M.steel,.06,.98,-.96,.34,.54,.32);
   const way=[[tx,.64,.18],[tx,.64,-.72],[tx,1.23,-.72],[.08,1.23,-.96],[dx,1.23,-.78],[dx,h,.7],[tx,.71,.7],[tx,.64,.18]];
   const flow=group(it,'flow');
   flow.userData.path=way;
   for(let i=1;i<way.length;i++)beam(it,'pipe',M.teal,way[i-1],way[i],.048,7);
   globe('bubble',M.bubble,0,0,0,.089,.089,.089,flow);
   if(aqua){
    const fish=group(it,'tilapia',[1,.51,.25]);
    globe('tilapia_body',M.fish,0,0,0,.26,.127,.09,fish);
    globe('tail',M.fishFin,-.24,0,0,.105,.118,.038,fish);
   }
  }else if(['warung','workbench','warehouse','gazebo'].includes(kind)){
   const stall=kind==='warung',store=kind==='warehouse',tour=kind==='gazebo';
   if(kind!=='workbench')roof(2.11,.79,stall?M.redEnamel:tour?M.straw:M.terracotta);
   if(tour||store)part('plinth',M.timber,0,.14,0,w*.84,.28,d*.82);
   if(store){
    for(const k of [-1,1]){
     part('wall',M.timber,k*w*.39,1,0,.085,2,d*.82);
     for(let i=0;i<2;i++){
      part('shelf',M.bamboo,k*1.04,.36+i*.83,0,.82,.08,2.8);
      if(!far)sack(it,'sacks',k*1.04,.4+i*.84,-.66,.64);
     }
    }
    part('back',M.plaster,0,1.11,-1.41,3.17,2,.1);
   }else if(tour){
    for(const k of [-1,1]){
     part('seat',M.bamboo,k*1.21,.62,0,.54,.13,2.92);
     part('back',M.timber,k*1.46,.9,0,.08,.55,2.92);
    }
    part('step',M.concrete,0,.082,1.66,1.46,.16,.27);
   }else{
    const z=stall?.71:0;
    part('worktop',M.timber,0,.88,z,w*.8,.129,.98);
    for(const k of [-1,1])for(const j of [-1,1])pole(M.bamboo,k*w*.34,z+j*.4,.87);
    part('board',M.bamboo,-.39,.969,z,.68,.066,.46);
    ring(it,'cookpot',M.steel,.49,.95,z,.27,.32);
    globe('lid',M.zincDetailed,.49,1.27,z,.29,.055,.29);
    globe('knob',M.dark,.49,1.35,z,.045);
    globe('plate',M.cream,-.39,1.02,z,.24,.04,.21,stock);
    globe('meal',M.yellow,-.39,1.078,z,.19,.071,.18,stock);
    if(stall){
     for(let i=0;i<11;i++)part('awning_stripe',i%2?M.redEnamel:M.cream,-1.7+i*.34,1.972,1.521,.34,.33,.07);
     const awning=group(it,'friend_awning');
     for(const k of [-1,1])globe('lantern',colors.sun,k*1.38,1.63,1.22,.191,.231,.191,awning);
     part('friendly_banner',M.teal,0,2.4,1.47,2.3,.45,.116,awning);
    }
   }
  }else if(kind==='bench'||kind==='bridge'||kind==='bamboo'||kind==='laundry'){
   const bench=kind==='bench',bridge=kind==='bridge',line=kind==='laundry';
   for(const k of [-1,1]){
    pole(M.timber,k*w*.427,-d*.29,line?1.79:1.04);
    if(bridge||bench)pole(M.timber,k*w*.427,d*.29,bench?.48:1.04);
    if(bridge||!bench)part('rope',M.bamboo,0,line?1.63:bridge?.92:.66+k*.25,bridge?k*d*.29:0,w*.88,.063,.068);
   }
   if(bench||bridge){
    for(let i=-4;i<=4;i++)part('board',i%2?M.timber:M.bamboo,w*i/10,bridge?.27:.47,0,w*.095,.095,d*.73);
    if(bench)part('backboard',M.timber,0,.88,-.31,w*.9,.27,.077,trim);
   }else for(let i=-3;i<=3;i++){
    if(line)part('sarong',i%2?M.teal:M.redEnamel,i*.29,1.18,0,.27,.91,.043,trim).rotation.x=.085*sin(i*1.6);
    else pole(M.bamboo,i*.26,0,1.02+.12*sin(i),.086);
   }
  }else if(kind==='sign'||kind==='scarecrow'||kind==='light'||kind==='lantern'||kind==='twins'){
   const sign=kind==='sign',scare=kind==='scarecrow';
   pole(M.timber,0,0,1.83,.067);
   if(sign){
    part('board',M.straw,0,1.31,0,1.69,.68,.127,trim);
    part('lintel',M.timber,0,1.68,0,1.78,.112,.226);
   }else if(scare){
    part('arms',M.bamboo,0,1.37,0,1.56,.08,.08);
    part('shirt',M.teal,0,1.15,0,.65,.68,.31,trim);
    globe('head',M.straw,0,1.71,0,.195);
    globe('hat',M.timber,0,1.89,0,.34,.105,.32);
    for(const k of [-1,1])globe('eye',M.dark,k*.064,1.75,.183,.021);
   }else{
    if(kind==='twins')part('bar',M.timber,0,1.8,0,1.52,.075,.085);
    for(const x of kind==='twins'?[-.64,.64]:[0]){
     globe('paper',kind==='light'?M.cream:M.redEnamel,x,1.52,0,.213,.294,.213,trim);
     ring(it,'base',M.steel,x,1.27,0,.176,.065);
     globe('lamp',colors.sun,x,1.51,0,.226,.266,.226,stock);
    }
   }
  }else if(kind==='barrow'||kind==='bike'||kind==='motorbike'){
   const push=kind==='barrow',motor=kind==='motorbike';
   for(const x of push?[.57]:[-.64,.64]){
    const wheel=group(it,'wheel',[x,.285,0]);wheel.rotation.x=PI/2;
    ring(wheel,'tyre',M.dark,0,-.044,0,.285,.088,motor?.088:.04);
    if(!far)for(let i=0;i<7;i++)beam(wheel,'spoke',M.steel,[0,0,0],[.257*cos(i*.898),0,.257*sin(i*.898)],.014,6);
   }
   beam(trim,'frame',M.teal,[-.72,.31,0],[.66,.31,0],.059);
   if(push){
    part('bucket',M.redEnamel,0,.65,0,1.02,.48,.8,trim);
    for(const k of [-1,1])beam(it,'handle',M.timber,[-.87,.69,k*.29],[.54,.313,0],.044);
    pole(M.steel,-.49,.15,.61);
   }else{
    beam(it,'fork',M.steel,[.64,.286,0],[.45,1.02,0],.045);
    beam(it,'frame',M.steel,[-.35,.83,0],[.5,.63,0],.04);
    beam(it,'post',M.steel,[-.28,.31,0],[-.35,.84,0],.058);
    part('saddle',M.dark,-.38,.86,0,motor?.8:.33,.121,.22);
    part('handlebar',M.steel,.45,1,0,.06,.075,.69);
    if(motor)globe('fairing',M.redEnamel,-.02,.55,0,.65,.301,.262,trim);
   }
  }else if(kind==='jasmine'||kind==='well'){
   const well=kind==='well';
   ring(it,'rim',well?M.concrete:M.terracotta,0,0,0,well?.807:.308,well?.89:.45,.082);
   if(well){roof(1.68,.34);globe('spring',M.water,0,.6,0,.74,.03,.74);}
   else for(let i=0;i<(far?3:9);i++){
    const x=.21*cos(i*2.4),z=.21*sin(i*2.4);
    globe('leaf',M.leaf,x,.59,z,.126,.198,.126);
    globe('flower',M.cream,x,.76,z,.061);
   }
  }else if(kind==='hamper')basket(0,0);
  else if(kind==='hay'){
   part('bale',M.straw,0,.34,0,1.18,.68,.82);
   for(const k of [-1,1])part('twine',M.bamboo,.32*k,.34,0,.042,.698,.836);
  }else{
   const pond=kind==='lotus';
   part('bank',M.soil,0,.086,0,w*.97,.172,d*.97);
   part('water',colors.water,0,.18,0,w*(pond?.88:.99),.06,d*.73);
   if(pond)for(let i=0;i<5;i++){
    const x=.71*cos(i*2.4),z=.55*sin(i*2.4);
    globe('pad',M.leaf,x,.219,z,.226,.035,.21);
    globe('lotus',M.pink,x,.319,z,.143,.135,.14);
   }
  }
  // Keep a separate material batch for the player's accent color.
  if(!trim.children.length)part('seal',M.teal,0,.12,.09,.177,.094,.047,trim);
 }
 return {root};
}
