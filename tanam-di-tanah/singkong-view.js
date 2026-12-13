import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

import {cameraTools,daylight,grain,surface,rounded} from '../hydroponic/studio.js';

const soil = {kosong:'#967957',cadangan:'#a58d71',stek:'#a27951',tumbuh:'#87623e',panen:'#775936'};

// A red petiole carries a seven-lobed blade. The centre vein rises out
// of the folded surface. Instances vary in age, azimuth and leaf size.
function cassavaLeaf() {
  const positions=[],colors=[],indices=[];
  const vertex=(x,y,z,hex)=>{
    const c=new THREE.Color(hex);
    positions.push(x,y,z);colors.push(c.r,c.g,c.b);
    return positions.length/3-1;
  };
  for(let side=0;side<4;side++){
    const a=side*Math.PI/2,b=a+Math.PI/2;
    const offset=positions.length/3;
    for(const t of [0,1])for(const q of [a,b])
      vertex(.47*t,.26*t+Math.sin(q)*.012,Math.cos(q)*.012,'#c4754b');
    indices.push(offset,offset+1,offset+2,offset+2,offset+1,offset+3);
  }
  for(let i=-3;i<=3;i++){
    const angle=i*.728;
    for(let j=0;j<=6;j++){
      const t=j/6;
      const r=(.55-Math.abs(i)*.054)*t;
      const w=.062*Math.sin(t*Math.PI)**.78;
      for(const k of [-1,0,1]){
        const x=.47+Math.cos(angle)*r-Math.sin(angle)*k*w;
        const z=Math.sin(angle)*r+Math.cos(angle)*k*w;
        const y=.26+Math.sin(t*Math.PI)*.065-t*t*(.08+.04*Math.cos(i*2))-Math.abs(k)*w*.48;
        const n=vertex(x,y,z,k===0?(j<3?'#a9c85e':'#68a52b'):k===1?'#398130':'#286222');
        if(j&&k!==-1)indices.push(n-4,n-1,n,n-4,n,n-3);
      }
    }
  }
  const leaf=new THREE.BufferGeometry();
  leaf.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  leaf.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  leaf.setIndex(indices);
  leaf.computeVertexNormals();
  return leaf;
}

export function createCassavaView(host,onLoss,onSelect) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e8eee0');
  const camera = new THREE.PerspectiveCamera(40,1,.06,600);
  const renderer = new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  renderer.domElement.setAttribute('role','img');
  renderer.domElement.setAttribute('aria-label','Model 3D petak singkong dan tanaman');
  host.append(renderer.domElement);

  const sun=daylight(scene,renderer,new THREE.Vector3(18,0,16),26);
  const dirt=grain(9,12,true), gravel=grain(40,45,true), bark=grain(2,7,true);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.maxPolarAngle = Math.PI*.46;
  controls.minDistance = 1.4;
  const groundMat = surface('#b39569',gravel,.014);
  const ridgeMat=surface('#936644',dirt,.027);
  const soilMaterials = Object.fromEntries(Object.entries(soil).map(([phase,color])=>
    [phase,surface(color,dirt,.022,.96)]));
  const stalkMat = surface('#997459',bark,.004);
  const leafMat = new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.66});
  const rootMat = surface('#a86f43',bark,.012);
  const emphasis = new THREE.MeshBasicMaterial({color:'#ffcf4a'});
  const box = rounded(1,1,1,.025);
  const rim = new THREE.BoxGeometry(1,1,1);
  const sections=Array.from({length:9},(_,i)=>[
    new THREE.Vector2(1-i*.042,i/9-.5),
    new THREE.Vector2(.91-i*.042,(i+.18)/9-.5),
    new THREE.Vector2(.86-i*.042,(i+.91)/9-.5)
  ]).flat();
  sections.push(new THREE.Vector2(.52,.5),new THREE.Vector2(0,.5));
  const stalk=new THREE.LatheGeometry(sections,7);
  const leaf = cassavaLeaf();
  const root=new THREE.LatheGeometry([[0,-1],[.28,-.82],[.77,-.48],[.99,-.17],[1,.22],[.87,.47],[.39,.81],[.15,1],[0,1]].map(([x,y])=>new THREE.Vector2(x,y)),13);
  const land = new THREE.Mesh(box,groundMat);
  land.receiveShadow=true;
  const border=new THREE.Group();
  for(let i=0;i<4;i++)border.add(new THREE.Mesh(rim,emphasis));
  let furrows, activeFocus='plot';
  const field = new THREE.Group();
  const canopy = new THREE.Group();
  const holes=new THREE.InstancedMesh(new THREE.SphereGeometry(1,14,8),surface('#422819',dirt,.02),24);
  holes.count=0;holes.frustumCulled=false;
  scene.add(holes);
  scene.add(land,field,canopy,border);
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  let plan, plots, selected;
  let crop, sprigs;
  let pulling;
  let frame = 0;

  function draw() { renderer.render(scene,camera); }

  function resize() {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.setSize(host.clientWidth,host.clientHeight,false);
    camera.aspect = host.clientWidth/host.clientHeight;
    camera.updateProjectionMatrix();
    if(plan)activeFocus==='all'?fit():focusPlot();
    else draw();
  }

  function position(plot,index) {
    const step = plan.input.spacing;
    const {across,down} = plan.beds;
    return [
      plot.x+(plot.w-(across-1)*step)/2+(index%across)*step,
      plot.z+(plot.d-(down-1)*step)/2+Math.floor(index/across)*step
    ];
  }

  function setMatrix(mesh,index,x,y,z,sx,sy,sz,turn=0) {
    dummy.position.set(x,y,z);
    dummy.rotation.set(0,turn,0);
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(index,dummy.matrix);
  }

  function rebuildCrops() {
    if (crop) {
      canopy.remove(crop,sprigs);
      crop.dispose();
      sprigs.dispose();
    }
    const visibleCount = plots.reduce((total,plot)=>total+Math.min(120,plot.count),0);
    crop = new THREE.InstancedMesh(stalk,stalkMat,visibleCount);
    sprigs = new THREE.InstancedMesh(leaf,leafMat,7*visibleCount);
    crop.castShadow=sprigs.castShadow=sprigs.receiveShadow=true;
    canopy.add(crop,sprigs);
    let stem = 0, leaves = 0;
    for (const plot of plots) {
      const sample = Math.min(120,plot.count);
      const growth=plot.age/plan.input.months;
      for (let i=0;i<sample;i++) {
        const index = Math.floor(i*plot.count/sample);
        const [x,z] = position(plot,index);
        const height=plot.age===0?.24:(.31+growth*1.46)*(.92+.10*Math.cos(index*34));
        setMatrix(crop,stem++,x,.10+height/2,z,.031,height,.031);
        if (plot.age===0) continue;
        for (let j=0;j<(visibleCount>1100?4:7);j++) {
          const angle=index*1.618+j*2.4;
          const radius=Math.min(.54,height*.60,plan.input.spacing*.55)*(.92+.11*Math.cos(j*7+index));
          setMatrix(sprigs,leaves,x,.10+height*(1-j*.056),z,radius,radius,radius,angle);
          sprigs.setColorAt(leaves++,tint.set(j<2?'#f9ffd3':plot.phase==='panen'?'#ccdf97':'#bbd999'));
        }
      }
    }
    sprigs.count = leaves;
    crop.instanceMatrix.needsUpdate = true;
    sprigs.instanceMatrix.needsUpdate = true;
    if (sprigs.instanceColor) sprigs.instanceColor.needsUpdate = true;
  }

  function update(next,nextPlots,id) {
    const planChanged = plan!==next;
    const plotsChanged = plots!==nextPlots;
    plan = next;
    plots = nextPlots;
    selected = plots[id];
    if (planChanged) {
      finishPull();
      field.clear();
      if(furrows){scene.remove(furrows);furrows.dispose()}
      const extent=Math.max(plan.input.width,plan.input.depth)*.77;
      sun.target.position.set(plan.input.width/2,0,plan.input.depth/2);
      sun.position.copy(sun.target.position).add(new THREE.Vector3(-extent,extent*2,extent*.54));
      Object.assign(sun.shadow.camera,{left:-extent,right:extent,bottom:-extent,top:extent,far:extent*5});
      sun.shadow.camera.updateProjectionMatrix();
      sun.shadow.normalBias=.012;
      const rows=Math.min(80,plan.beds.down||0);
      furrows=new THREE.InstancedMesh(box,ridgeMat,rows*plots.filter(p=>!p.reserve).length);
      furrows.receiveShadow=true;
      scene.add(furrows);
      let row=0;
      land.scale.set(plan.input.width,.12,plan.input.depth);
      land.position.set(plan.input.width/2,-.08,plan.input.depth/2);
      for (const plot of plots) {
        const bed = new THREE.Mesh(box,soilMaterials[plot.phase]);
        bed.position.set(plot.x+plot.w/2,-.02,plot.z+plot.d/2);
        bed.scale.set(plot.w,.13,plot.d);
        bed.receiveShadow=true;
        field.add(bed);
        if(!plot.reserve)for(let j=0;j<rows;j++){
          const z=plot.z+plot.d/2+(j-(rows-1)/2)*plan.input.spacing;
          setMatrix(furrows,row++,plot.x+plot.w/2,.04,z,plot.w*.98,.133,plan.input.spacing*.55);
        }
      }
    }
    if (plotsChanged) {
      finishPull();
      holes.count=0;
      for(const plot of plots)if(plot.phase==='panen'){
        const end=Math.min(plan.mature,plot.count+24);
        for(let i=plot.count;i<end&&holes.count<24;i++){
          const [x,z]=position(plot,i);
          setMatrix(holes,holes.count++,x,.102,z,.23,.035,.17,i*1.6);
        }
      }
      holes.instanceMatrix.needsUpdate=true;
      for (const [id,bed] of field.children.entries()) bed.material = soilMaterials[plots[id].phase];
      rebuildCrops();
      renderer.shadowMap.needsUpdate=true;
    }
    border.visible = Boolean(selected);
    if (selected) {
      border.position.set(selected.x+selected.w/2,.13,selected.z+selected.d/2);
      for(const [i,edge] of border.children.entries()){
        const sign=i%2?1:-1;
        edge.position.set(i<2?sign*selected.w/2:0,0,i>=2?sign*selected.d/2:0);
        edge.scale.set(i<2?.09:selected.w,.08,i<2?selected.d:.09);
      }
    }
    draw();
  }

  function look(x,z,radius) {
    controls.target.set(x,.75,z);
    camera.position.set(x+radius*.70,radius*.94,z+radius*.82);
    controls.maxDistance = Math.max(24,Math.hypot(plan.input.width,plan.input.depth)*2.5);
    controls.update();
    draw();
  }

  function fit() {
    activeFocus='all';
    const {width,depth} = plan.input;
    look(width/2,depth/2,Math.max(width,depth)*1.36/Math.min(1,camera.aspect));
  }

  function focusPlot() {
    if (!selected) return fit();
    activeFocus='plot';
    const {x,z,w,d} = selected;
    look(x+w/2,z+d/2,Math.max(2.8,w,d)*.92/Math.min(1,camera.aspect));
  }

  function finishPull() {
    cancelAnimationFrame(frame);
    if (pulling) scene.remove(pulling);
    pulling = undefined;
    frame = 0;
  }

  function pull(plot,count) {
    finishPull();
    if (!plot) return;
    pulling = new THREE.Group();
    scene.add(pulling);
    for (let i=0;i<Math.min(5,count);i++) {
      const [x,z] = position(plot,plot.count+i);
      const plant = new THREE.Group();
      plant.position.set(x,0,z);
      const branch = new THREE.Mesh(stalk,stalkMat);
      branch.position.y = .60;
      branch.scale.set(.045,1.25,.045);
      plant.add(branch);
      const crown = new THREE.Mesh(leaf,leafMat);
      crown.position.y = 1.2;
      crown.scale.setScalar(.46);
      for(let j=0;j<6;j++){
        const branchLeaf=crown.clone();
        branchLeaf.position.y-=j*.066;
        branchLeaf.rotation.y=j*2.4;
        plant.add(branchLeaf);
      }
      for (let j=0;j<4;j++) {
        const angle = j*Math.PI/2+.35;
        const tuber = new THREE.Mesh(root,rootMat);
        tuber.position.set(Math.cos(angle)*.144,-.216,Math.sin(angle)*.144);
        tuber.scale.set(.095,.27,.09);
        tuber.rotation.set(-Math.sin(angle)*.62,0,Math.cos(angle)*.62);
        plant.add(tuber);
      }
      pulling.add(plant);
    }
    const [x,z]=position(plot,plot.count);
    controls.target.set(x,1.12,z);
    camera.position.set(x+.65,2.68,z+3.92);
    controls.update();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = performance.now();
    function animate(now) {
      const elapsed = now-started;
      const lift = reduced ? 1 : Math.min(1,elapsed/660);
      pulling.position.y = 1.3*(1-(1-lift)**3);
      if (elapsed>=2900) {finishPull();focusPlot()} else frame = requestAnimationFrame(animate);
      draw();
    }
    frame = requestAnimationFrame(animate);
  }

  const canvas=renderer.domElement;
  const detach=cameraTools(canvas,camera,controls,fit,{reset:focusPlot});
  const ray=new THREE.Raycaster();
  const abort=new AbortController();
  let start;
  canvas.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]},{signal:abort.signal});
  canvas.addEventListener('click',e=>{
    if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return;
    const rect=canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
    const [hit]=ray.intersectObjects(field.children);
    if(hit)onSelect(field.children.indexOf(hit.object));
  },{signal:abort.signal});
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  controls.addEventListener('change',draw);
  const lost = event => {event.preventDefault();onLoss();};
  renderer.domElement.addEventListener('webglcontextlost',lost);
  resize();
  return {update,resize,fit,focusPlot,pull,dispose() {
    finishPull();
    observer.disconnect();
    controls.dispose();detach();abort.abort();
    furrows?.dispose();ridgeMat.dispose();
    holes.geometry.dispose();holes.material.dispose();holes.dispose();
    sun.shadow.dispose();
    dirt.dispose();gravel.dispose();bark.dispose();
    renderer.domElement.removeEventListener('webglcontextlost',lost);
    crop?.dispose();
    sprigs?.dispose();
    for (const item of [box,rim,stalk,leaf,root,groundMat,...Object.values(soilMaterials),stalkMat,leafMat,rootMat,emphasis]) item.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }};
}
