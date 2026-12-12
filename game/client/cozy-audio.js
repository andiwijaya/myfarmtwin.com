// Original procedural sounds. The mixer owns one context for this page only.
const key='myfarmtwin.sound.v1';
const defaults={effects:46,ambient:24,music:13,mute:false};
/** @param {any} config */
export function levels(config){
 const result={...defaults};
 for(const field of /** @type {const} */(['effects','ambient','music'])){
  if(Number.isInteger(config?.[field]))result[field]=Math.max(0,Math.min(100,config[field]));
 }
 result.mute=config?.mute===true;
 return result;
}
/** @typedef {'effects'|'ambient'|'music'} Channel */
export class FarmAudio{
 constructor(){
  /** @type {AudioContext|null} */this.audio=null;
  this.level=levels(null);
  try{this.level=levels(JSON.parse(localStorage.getItem(key)||'null'));}catch{/* Optional preference. */}
  this.timer=0;this.beat=0;this.tick=6;this.zone='garden';this.voices=0;
  this.controller=new AbortController();
  const signal=this.controller.signal;
  const activate=()=>this.start();
  document.addEventListener('pointerdown',activate,{signal});
  document.addEventListener('keydown',activate,{signal});
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)void this.audio?.suspend().catch(()=>{});
   else if(this.audio)this.start();
  },{signal});
 }
 start(){
  if(document.hidden||this.level.mute||typeof AudioContext==='undefined')return;
  try{
   this.audio??=new AudioContext();
   if(this.audio.state==='suspended')void this.audio.resume().catch(()=>{});
   if(!this.timer)this.timer=window.setInterval(()=>this.pulse(),1250);
  }catch{/* Audio is optional on restricted devices. */}
 }
 /** @param {Channel} channel @param {number} hz @param {number} end @param {number} duration @param {number} [delay] @param {OscillatorType} [shape] */
 note(channel,hz,end,duration,delay=0,shape='sine'){
  const a=this.audio,volume=this.level[channel]*.00086;
  if(!a||document.hidden||this.level.mute||!volume||this.voices>=8||a.state!=='running')return;
  const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay;
  o.type=shape;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+duration*.88);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);
  g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(g).connect(a.destination);this.voices++;
  o.onended=()=>{this.voices--;o.disconnect();g.disconnect();};o.start(t);o.stop(t+duration+.01);
 }
 /** @param {string} type */
 cue(type){
  if(/water|refill/i.test(type)){
   for(let i=0;i<4;i++)this.note('effects',360+i*82,960+i*90,.15,i*.078);
  }else if(/sell|order|harvest|collect|trade|claim/i.test(type)){
   [523,659,784].forEach((n,i)=>this.note('effects',n,n,.41,i*.09));
  }else if(type!=='advance')this.note('effects',270,136,.17,0,'triangle');
 }
 pulse(){
  if(!this.audio||document.hidden||this.level.mute)return;
  const n=this.beat++%16,night=this.tick%24>=18||this.tick%24<6;
  const pitch=[196,294,392,330,247,294,220,247,196,330,294,247,165,196,220,147][n];
  if(n%4!==3){this.note('music',pitch,pitch,1.16);this.note('music',pitch*2.01,pitch*2,.4,0,'triangle');}
  if(n%3!==0)return;
  if(this.zone.includes('pond'))this.note('ambient',229,781,.26);
  else if(this.zone.includes('market'))this.note('ambient',466,466,.69,0,'triangle');
  else if(night)for(const t of [0,.08,.16])this.note('ambient',2450,2180,.06,t);
  else for(const t of [0,.21])this.note('ambient',1300,1970,.21,t);
 }
 save(){
  try{localStorage.setItem(key,JSON.stringify(this.level));}catch{/* Optional. */}
  if(this.level.mute)void this.audio?.suspend().catch(()=>{});
  else this.start();
 }
 /** @param {HTMLElement} root @param {(a:string,b:string)=>string} tr */
 panel(root,tr){
  root.replaceChildren();
  const toggle=document.createElement('button');
  const update=()=>{toggle.textContent=tr('Hening','Mute');toggle.setAttribute('aria-pressed',String(this.level.mute));};
  toggle.onclick=()=>{this.level.mute=!this.level.mute;this.save();update();};
  update();root.append(toggle);
  const names={effects:tr('Efek','Effects'),ambient:tr('Suasana','Ambience'),music:tr('Musik','Music')};
  for(const field of /** @type {const} */(['effects','ambient','music'])){
   const label=document.createElement('label'),input=document.createElement('input');
   label.textContent=names[field];input.type='range';input.value=String(this.level[field]);
   input.oninput=()=>{this.level[field]=Number(input.value);this.save();};
   input.onchange=()=>this.note(field,440,440,.28);
   label.append(input);root.append(label);
  }
 }
 dispose(){
  clearInterval(this.timer);this.controller.abort();void this.audio?.close().catch(()=>{});
 }
}
