// Shared only by the four on-demand WebGL bundles. Units are metres.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export function rounded(w,h,d,r=.004) {
  return new RoundedBoxGeometry(w,h,d,1,Math.min(r,w*.28,h*.28,d*.28));
}

export function daylight(scene, renderer, center, span) {
  scene.background = new T.Color('#e6ebe8');
  const sky = new T.HemisphereLight('#f8fbff','#c1b5a2',1.68);
  const key = new T.DirectionalLight('#fff3dd',2.65);
  const rim = new T.DirectionalLight('#e1f0ff',.62);
  rim.position.set(2,2,-4);
  key.target.position.copy(center);
  key.position.copy(center).addScaledVector(new T.Vector3(-.65,1.65,.62),span);
  key.castShadow=true;
  key.shadow.mapSize.setScalar(matchMedia('(max-width:600px)').matches?1024:1536);
  Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.05,far:span*4});
  key.shadow.normalBias=.002*span;
  key.shadow.bias=-.00022;
  key.shadow.radius=2;
  scene.add(sky,key,key.target,rim);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  return key;
}

// Deterministic fine and coarse surface grain, shared between albedo and relief.
export function grain(repeatX=2,repeatY=repeatX,soil=false) {
  const surface=document.createElement('canvas');
  surface.width=surface.height=256;
  const ctx=surface.getContext('2d');
  let seed=5917;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  ctx.fillStyle='#e7e7e7';
  ctx.fillRect(0,0,256,256);
  for(const step of [16,6,2,.65]) {
    for(let i=0;i<16000/(step*step);i++) {
      const gray=Math.floor(95+random()*160);
      ctx.fillStyle='rgba('+gray+','+gray+','+gray+','+(soil?.58:.28)+')';
      ctx.beginPath();
      ctx.ellipse(random()*256,random()*256,step*random()+.3,step*.56,random()*Math.PI,0,Math.PI*2);
      ctx.fill();
    }
  }
  const map=new T.CanvasTexture(surface);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.repeat.set(repeatX,repeatY);
  map.anisotropy=4;
  return map;
}

export function surface(color,map,bumpScale=.003,roughness=.85){
  return new T.MeshStandardMaterial({color,map,bumpMap:map,bumpScale,roughness});
}

// A camera shortcut does not dispatch any domain action. Keep page scrolling
// available on touch screens until the visitor chooses to manipulate the scene.
export function cameraTools(canvas, camera, controls, fit, options={}) {
  const host=document.querySelector('[data-camera-tools]');
  if(!host)return ()=>{};
  const abort=new AbortController();
  const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:abort.signal});
  const bar=document.createElement('div');
  bar.className='camera-row';
  bar.role='group';
  bar.setAttribute('aria-label','Kamera 3D');
  const rotate=angle=>{
    const v=camera.position.clone().sub(controls.target);
    v.applyAxisAngle(new T.Vector3(0,1,0),angle);
    camera.position.copy(controls.target).add(v);
    controls.update();
  };
  const zoom=factor=>{
    if(camera.isOrthographicCamera){
      camera.zoom=T.MathUtils.clamp(camera.zoom*factor,controls.minZoom,controls.maxZoom);
      camera.updateProjectionMatrix();
    }else{
      const v=camera.position.clone().sub(controls.target);
      v.setLength(T.MathUtils.clamp(v.length()/factor,controls.minDistance,controls.maxDistance));
      camera.position.copy(controls.target).add(v);
    }
    controls.update();
    controls.dispatchEvent({type:'change'});
  };
  function button(label,title,fn){
    const control=document.createElement('button');
    control.type='button';
    control.className='camera-key';
    control.title=title;
    control.setAttribute('aria-label',title);
    control.textContent=label;
    on(control,'click',fn);
    bar.append(control);
    return control;
  }
  const left=()=>rotate(-Math.PI/8),right=()=>rotate(Math.PI/8);
  if(!options.rotateButtons){
    button('↶','Putar kiri',left);
    button('↷','Putar kanan',right);
  }
  button('−','Perkecil',()=>zoom(.8));
  button('+','Perbesar',()=>zoom(1.25));
  if(!options.fitButton)button('Pas ke layar','Pas ke layar',fit);
  if(!options.resetButton)button('Sudut awal','Sudut awal',options.reset||fit);
  canvas.tabIndex=0;
  const mobile=matchMedia('(pointer:coarse), (max-width:680px)');
  let touch=false;
  const touchToggle=button('','Gerakkan model',()=>{touch=!touch;apply()});
  function apply(){
    touchToggle.hidden=!mobile.matches;
    touchToggle.setAttribute('aria-pressed',String(touch));
    touchToggle.textContent=touch?'Gulir halaman':'Gerakkan model';
    touchToggle.setAttribute('aria-label',touchToggle.textContent);
    controls.enabled=!mobile.matches||touch;
    canvas.style.setProperty('touch-action',controls.enabled?'none':'pan-y','important');
  }
  on(mobile,'change',apply);
  apply();
  on(canvas,'keydown',e=>{
    const action={ArrowLeft:left,ArrowRight:right,'-':()=>zoom(.8),'+':()=>zoom(1.25),'=':()=>zoom(1.25),Home:options.reset||fit,Escape:()=>{touch=false;apply()}};
    if(e.ctrlKey||e.altKey||e.metaKey||!Object.hasOwn(action,e.key))return;
    e.preventDefault();
    action[e.key]();
  });
  host.replaceChildren(bar);
  return ()=>{abort.abort();bar.remove()};
}

// Folded blades use a central rib, secondary veins and ruffled outer edges.
export function lettuce() {
  const positions=[],colors=[],faces=[],uv=[];
  const cols=14,rows=17;
  for(let i=0;i<14;i++){
    const rotate=i*2.39996, inner=i/14;
    const spread=.096-.064*inner, tall=.049+.093*inner;
    const base=positions.length/3;
    const green=new T.Color().setHSL(.242-inner*.037,.57+inner*.14,.295+.15*inner+.04*Math.cos(i*19));
    for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){
      const t=row/rows,s=(col/cols-.5)*2;
      const edge=Math.pow(Math.abs(s),3)*t;
      const w=Math.pow(Math.sin(Math.PI*t*.96),.5)*(.055-inner*.014)*(.6+.82*t);
      const a=s*w*(1+.10*Math.sin(t*29+i)*edge);
      const r=spread*Math.sin(t*1.75)-.016*s*s*t+.004*Math.sin(s*9+i)*t*t;
      const y=tall*Math.sin(t*1.87)+.012*t*s*s+edge*Math.sin(t*26+col*.6+i)*.004
        +.005*Math.sin(s*12+i)*t**3;
      positions.push(r*Math.cos(rotate)-a*Math.sin(rotate),y,r*Math.sin(rotate)+a*Math.cos(rotate));
      const c=green.clone().multiplyScalar(.4+t*.85+edge*.26);
      if(col===cols/2)c.lerp(new T.Color('#ccdf87'),.42*(1-t));
      colors.push(c.r,c.g,c.b);uv.push(col/cols,t);
      if(row&&col){
        const n=base+row*(cols+1)+col;
        faces.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(faces);
  g.computeVertexNormals();
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#c2db99';ctx.fillRect(0,0,128,128);
  ctx.strokeStyle='#faffb7';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(64,128);ctx.lineTo(64,12);ctx.stroke();
  for(let j=20;j<124;j+=13)for(const dir of [-1,1]){
    ctx.beginPath();ctx.lineWidth=.92;
    ctx.moveTo(64,j);ctx.quadraticCurveTo(64+dir*31,j-12,64+dir*58,j-33);ctx.stroke();
    for(let i=1;i<=3;i++){
      const u=64+dir*i*14, v=j-i*7;
      ctx.beginPath();ctx.lineWidth=.56;ctx.moveTo(u,v);ctx.lineTo(u+dir*7,v-11);ctx.stroke();
    }
  }
  const map=new T.CanvasTexture(canvas);
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,map,bumpMap:map,bumpScale:.0024,roughness:.59});
  return {geometry:g,material:mat};
}

export function plants(template,centres){
  const group=new T.InstancedMesh(template.geometry,template.material,centres.length);
  const tr=new T.Object3D();
  centres.forEach((p,i)=>{
    tr.position.copy(p);tr.rotation.y=i*2.4;
    tr.scale.setScalar(.83+.16*Math.sin(i*91.45));
    tr.updateMatrix();group.setMatrixAt(i,tr.matrix);
    group.setColorAt(i,new T.Color().setHSL(.21,.32,.84+.11*Math.sin(38*i)));
  });
  group.castShadow=group.receiveShadow=true;
  return group;
}

// Slots are cut out of the pot wall in both the colour and shadow passes.
export function netPot(color){
  const slots=document.createElement('canvas');
  slots.width=512;slots.height=128;
  const ctx=slots.getContext('2d');
  ctx.fillStyle='white';ctx.fillRect(0,0,512,128);
  ctx.fillStyle='black';
  for(let x=4;x<512;x+=32){
    for(const y of [10,67]){
      ctx.beginPath();ctx.roundRect(x,y,24,46,5);ctx.fill();
    }
  }
  const alphaMap=new T.CanvasTexture(slots);
  return new T.MeshStandardMaterial({color,alphaMap,alphaTest:.46,side:T.DoubleSide,roughness:.51});
}
