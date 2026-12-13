import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {cameraTools, daylight, grain, lettuce, netPot, plants, rounded, surface} from './studio.js';
import {engineering as e} from './engine.js';

const scaled = p => new THREE.Vector3(p.x / 1000, p.y / 1000, p.z / 1000);
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const xAxis = point(1, 0, 0);
const yAxis = point(0, 1, 0);
const solid = (color, roughness = .7) => new THREE.MeshStandardMaterial({color, roughness});

export function createView(host, initial, onContextLoss) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e7efe5');
  const camera = new THREE.PerspectiveCamera(39, 1, .03, 100);
  const renderer = new THREE.WebGLRenderer({antialias: true});
  renderer.setPixelRatio(Math.min(1.75, devicePixelRatio || 1));
  renderer.domElement.setAttribute('aria-label', 'Model tiga dimensi rak hidroponik');
  renderer.domElement.setAttribute('role', 'img');
  host.append(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.maxPolarAngle = Math.PI * .48;
  controls.minDistance = .45;
  controls.maxDistance = 22;
  const light = daylight(scene, renderer, point(1,0,1), 2);
  const crop = lettuce();
  const concrete = grain(7,5);
  const mats = {roots:solid('#f1dfb4'), nutrient:solid('#79dcd5',.16), steel:solid('#adbec1',.26),
    floor:surface('#b7b6ab',concrete), rail: solid('#41645a', .49), tray: solid('#f0f1df'), cup: netPot('#1c3634'), plug: surface('#614730',grain(2,2,true),.006), rim: solid('#5c8872'), tank: solid('#276e60'), lid: solid('#357c6d'), pump: solid('#273944'), feed: solid('#158f87'), back: solid('#547eac'), water: new THREE.MeshBasicMaterial({color: '#a7ffd9'})};
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let model = initial;
  mats.tray.roughness=.38;
  mats.tray.bumpMap=grain(12,3);
  mats.tray.bumpScale=.0009;
  mats.nutrient.bumpMap=grain(8,1);
  mats.nutrient.bumpScale=.003;
  mats.steel.metalness=.72;
  mats.rail.metalness=.45;
  let body, greens;
  let sections=[], roots=[], streams=[];
  let focused='all', planted=true, visible=true;
  const abort=new AbortController();
  const panel=document.getElementById('nft-tools');
  const plantButton=panel.querySelector('[data-plant]');
  const trace=panel.querySelector('[data-trace]');
  let guided=trace.getAttribute('aria-pressed')==='true';
  planted=panel.dataset.planted!=='false';
  const hint=panel.querySelector('[role=status]');
  let drops = [];
  let frame = 0;
  let flow = 0;
  let showing = false;
  let disposed = false;

  function draw() {
    if (showing && !disposed) renderer.render(scene, camera);
  }

  function resize() {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    if (showing) focus(focused);
  }

  function fit() {
    const {inletHeight} = model.design;
    const framePoints = [...model.rack, ...model.tank, ...model.routeFeed, ...model.routeReturn];
    const minimumX = Math.min(...framePoints.map(p => p.x)) / 1000;
    const maximumX = Math.max(...framePoints.map(p => p.x)) / 1000;
    const minimumZ = Math.min(...framePoints.map(p => p.z)) / 1000;
    const maximumZ = Math.max(...framePoints.map(p => p.z)) / 1000;
    const top = (inletHeight + e.channelHeight + 162) / 1000;
    controls.target.set((minimumX + maximumX) / 2, top / 2, (minimumZ + maximumZ) / 2);
    const back = point(.48, .74, 1).normalize();
    const right = yAxis.clone().cross(back).normalize();
    const up = back.clone().cross(right).normalize();
    const vertical = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * .9;
    const horizontal = vertical * camera.aspect;
    let distance = 1.45;
    for (const x of [minimumX, maximumX]) for (const y of [0, top]) for (const z of [minimumZ, maximumZ]) {
      const corner = point(x, y, z).sub(controls.target);
      const depth = corner.dot(back);
      distance = Math.max(distance, depth + Math.abs(corner.dot(right)) / horizontal, depth + Math.abs(corner.dot(up)) / vertical);
    }
    controls.maxDistance = Math.max(22, distance * 1.6);
    camera.position.copy(controls.target).addScaledVector(back, distance);
    controls.update();
    draw();
  }

  function mesh(geometry, material, centre) {
    const item = new THREE.Mesh(geometry, material);
    if (centre) item.position.copy(centre);
    item.castShadow = item.receiveShadow = material !== mats.water;
    body.add(item);
    return item;
  }

  function box(width, height, depth, material, centre, rotation = 0) {
    const item = mesh(rounded(width, height, depth, material===mats.tank?.026:.004), material, centre);
    item.rotation.y = rotation;
    return item;
  }

  function beam(start, end, height, depth, material) {
    const a = scaled(start);
    const b = scaled(end);
    const direction = b.clone().sub(a);
    const item = box(direction.length(), height, depth, material, a.add(b).multiplyScalar(.5));
    item.quaternion.setFromUnitVectors(xAxis, direction.normalize());
    return item;
  }

  function pipe(raw, diameter, material) {
    const vertices = raw.map(scaled);
    for (let i = 1; i < vertices.length; i++) {
      const from = vertices[i - 1];
      const to = vertices[i];
      const axis = to.clone().sub(from);
      if (axis.lengthSq() < .0000001) continue;
      const piece = mesh(new THREE.CylinderGeometry(diameter / 2, diameter / 2, axis.length() + .006, 18), material, from.clone().lerp(to, .5));
      piece.quaternion.setFromUnitVectors(yAxis, axis.normalize());
      for(const at of [.09,.91]){
        const joint = mesh(new THREE.CylinderGeometry(diameter*.68,diameter*.68,diameter*.92,18),material,from.clone().lerp(to,at));
        joint.quaternion.copy(piece.quaternion);
      }
      if (i < vertices.length - 1) mesh(new THREE.SphereGeometry(diameter / 2, 8, 6), material, to);
    }
    return vertices;
  }

  function addDrops(vertices, count, phase = 0) {
    const path = new THREE.CurvePath();
    for (let i = 1; i < vertices.length; i++) {
      if (!vertices[i - 1].equals(vertices[i])) path.add(new THREE.LineCurve3(vertices[i - 1], vertices[i]));
    }
    if (path.getLength() === 0) return;
    const geometry = new THREE.SphereGeometry(.010, 10, 8);
    for (let i = 0; i < count; i++) {
      const bead = mesh(geometry, mats.water);
      bead.visible = false;
      drops.push({bead, path, offset: (i / count + phase) % 1});
    }
  }

  function clear() {
    if (!body) return;
    const geometry = new Set();
    greens?.dispose();
    body.traverse(object => { if (object.geometry && object.geometry!==crop.geometry) geometry.add(object.geometry); });
    for (const resource of geometry) resource.dispose();
    scene.remove(body);
  }

  function setModel(next) {
    model = next;
    clear();
    body = new THREE.Group();
    drops = [];
    scene.add(body);
    sections=[];roots=[];streams=[];
    const centres=[];
    const extent = Math.max(next.design.siteWidth,next.design.siteDepth)/1000;
    light.target.position.set(next.design.siteWidth/2000,0,next.design.siteDepth/2000);
    light.position.copy(light.target.position).addScaledVector(point(-.65,1.65,.62),extent);
    Object.assign(light.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,far:extent*5});
    light.shadow.camera.updateProjectionMatrix();
    const d = model.design;
    const rotation = -THREE.MathUtils.degToRad(d.tankRotation);
    box(d.siteWidth / 1000, .028, d.siteDepth / 1000, mats.floor, point(d.siteWidth / 2000, -.02, d.siteDepth / 2000));
    box(e.tankWidth / 1000, e.tankHeight / 1000, e.tankDepth / 1000, mats.tank, point(d.tankX / 1000, e.tankHeight / 2000, d.tankZ / 1000), rotation);
    box((e.tankWidth + 14) / 1000, .023, (e.tankDepth + 14) / 1000, mats.lid, point(d.tankX / 1000, .318, d.tankZ / 1000), rotation);
    for(const h of [.035,.235,.29])box(.565,.012,.405,mats.lid,point(d.tankX/1000,h,d.tankZ/1000),rotation);
    const outsidePump = scaled({...model.pumpPoint, y: e.tankHeight + 20});
    box(.055, .04, .047, mats.pump, outsidePump, rotation);

    const uprights = model.rack.map((base, index) => {
      const y = (index === 0 || index === 3 ? d.inletHeight : model.outletHeight) - 18;
      box(.035, y / 1000, .035, mats.rail, scaled({...base, y: y / 2}));
      box(.052,.012,.052,mats.pump,scaled({...base,y:2}));
      for(const h of [290,y]) mesh(new THREE.CylinderGeometry(.006,.006,.041,8),mats.steel,scaled({...base,y:h})).rotation.x=Math.PI*.5;
      return {...base, y};
    });
    for (const [from, to] of [[0, 3], [1, 2], [0, 1], [2, 3]]) {
      beam(uprights[from], uprights[to], .035, .035, mats.rail);
      beam({...uprights[from], y: 290}, {...uprights[to], y: 290}, .025, .025, mats.rail);
    }
    for (const t of [.08, .92]) {
      const cross = (a, b) => ({x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y), z: a.z + t * (b.z - a.z)});
      beam(cross(uprights[0], uprights[1]), cross(uprights[3], uprights[2]), .035, .035, mats.rail);
    }

    for (const ch of model.channels) {
      // A closed PVC channel with a removable wall for the root inspection.
      const normal=point(0,0,1).applyAxisAngle(yAxis,-THREE.MathUtils.degToRad(d.rackRotation));
      const strip=(y,off,h,w,mat)=>{
        const edge=p=>({x:p.x+off*normal.x,y:p.y+y,z:p.z+off*normal.z});
        return beam(edge(ch.inlet),edge(ch.outlet),h/1000,w/1000,mat);
      };
      strip(2,0,4,100,mats.tray);
      strip(48,0,4,100,mats.tray);
      strip(25,-48,46,4,mats.tray);
      const wall=strip(25,48,46,4,mats.tray);
      if(ch===model.channels.at(-1)) sections.push(wall);
      streams.push(strip(6,0,4,91,mats.nutrient));
      for (const end of [ch.inlet,ch.outlet])box(.009,.053,.103,mats.tray,scaled({...end,y:end.y+25}),-THREE.MathUtils.degToRad(d.rackRotation));
      for (const hole of ch.holes) {
        const position = scaled(hole);
        centres.push(position.clone().add(point(0,.005,0)));
        mesh(new THREE.CylinderGeometry(.025,.018,.031,32,1,true),mats.cup,position.clone().add(point(0,-.011,0)));
        const medium=mesh(new THREE.CylinderGeometry(.021,.014,.027,18),mats.plug,position.clone().add(point(0,-.010,0)));
        roots.push(medium);
        const lip=mesh(new THREE.TorusGeometry(.025,.003,8,28),mats.rim,position.clone().add(point(0,.004,0)));
        lip.rotation.x=Math.PI/2;
        if(ch===model.channels.at(-1))for(let j=0;j<7;j++){
          const a=position.clone().add(point(.014*Math.sin(j*5),-.018,.012*Math.cos(j*5)));
          const curve=new THREE.CatmullRomCurve3([a,a.clone().add(point(.003,-.012,.002)),a.clone().add(point(-.004,-.02,.004)),a.clone().add(point(.008,-.025,0))]);
          roots.push(mesh(new THREE.TubeGeometry(curve,10,.00094,5,false),mats.roots));
        }
      }
      pipe([ch.feedTap, {...ch.inlet, y: ch.inlet.y + 15}], .009, mats.feed);
      pipe([ch.outlet, ch.returnTap], .023, mats.back);
      addDrops([ch.inlet, ch.outlet].map(p => scaled({...p, y: p.y + 10})), 3);
    }
    addDrops(pipe(model.routeFeed, .017, mats.feed), 5);
    addDrops(pipe(model.routeReturn, .031, mats.back), 3);
    pipe(model.feedHeader, .017, mats.feed);
    pipe(model.returnHeader, .031, mats.back);
    greens=plants(crop,centres);
    body.add(greens);
    setFlow(flow);
    focus(focused);
  }

  function focus(id){
    focused=id;
    greens.visible=planted;
    for(const r of roots)r.visible=planted&&(r.material===mats.plug||id==='roots');
    for(const wall of sections)wall.visible=id!=='roots';
    if(flow&&showing)setFlow(flow);
    renderer.shadowMap.needsUpdate=true;
    plantButton.textContent=planted?'Kosongkan rak':'Isi tanaman';
    for(const b of panel.querySelectorAll('[data-focus]'))b.setAttribute('aria-pressed',String(b.dataset.focus===id));
    hint.textContent={
      all:'Alur air dari tandon ke kanal, lalu kembali ke tandon.',
      roots:planted?'Potongan kanal memperlihatkan net pot dan akar.':'Potongan kanal kosong. Isi tanaman untuk melihat akar.',
      tank:'Pompa celup memasok air melalui pipa hijau.',
      return:'Pipa biru mengumpulkan air dari ujung kanal.'
    }[id];
    if(id==='all')return fit();
    const ch=model.channels.at(-1);
    const rotation=-THREE.MathUtils.degToRad(model.design.rackRotation);
    const at=id==='roots'?ch.holes[Math.floor(ch.holes.length/2)]:id==='tank'?{x:model.design.tankX,y:210,z:model.design.tankZ}:ch.returnTap;
    controls.target.copy(scaled(at));
    const dir=id==='roots'?point(.12,.11,1):id==='tank'?point(.3,.7,1):point(1,.76,1);
    camera.position.copy(controls.target).addScaledVector(dir.normalize().applyAxisAngle(yAxis,rotation),
      (id==='roots'?.52:id==='tank'?1.45:1.15)/Math.min(camera.aspect,1));
    controls.update();
    draw();
  }

  function tick(time) {
    frame = 0;
    if (!showing || !visible || document.hidden || !flow || disposed) return;
    mats.nutrient.bumpMap.offset.x=reduceMotion.matches?0:time*.00023%1;
    for (const {bead, path, offset} of drops) {
      bead.visible = guided;
      if(!guided)continue;
      bead.position.copy(path.getPointAt((offset + (reduceMotion.matches ? 0 : time * .00020)) % 1));
    }
    draw();
    if (!reduceMotion.matches&&(guided||focused==='roots')) frame = requestAnimationFrame(tick);
  }

  function setFlow(value) {
    flow = value;
    for(const water of streams)water.visible=!!flow;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (flow && showing) tick(performance.now());
    else {
      for (const {bead} of drops) bead.visible = false;
      draw();
    }
  }

  function show(value) {
    showing = value;
    if (value) resize();
    setFlow(flow);
  }

  const reset=()=>focus('all');
  const detach=cameraTools(renderer.domElement,camera,controls,()=>focus(focused),{reset});
  const viewport=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motionChanged()});
  viewport.observe(host);
  document.addEventListener('visibilitychange',motionChanged,{signal:abort.signal});
  for(const b of panel.querySelectorAll('[data-focus]'))b.addEventListener('click',()=>focus(b.dataset.focus),{signal:abort.signal});
  trace.addEventListener('click',()=>{
    guided=!guided;
    trace.setAttribute('aria-pressed',String(guided));
    trace.textContent=guided?'Sembunyikan jejak':'Tampilkan jejak';
    setFlow(flow);
  },{signal:abort.signal});
  plantButton.addEventListener('click',()=>{planted=!planted;panel.dataset.planted=String(planted);focus(focused)},{signal:abort.signal});
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const contextLost = event => { event.preventDefault(); onContextLoss(); };
  renderer.domElement.addEventListener('webglcontextlost', contextLost);
  controls.addEventListener('change', draw);
  reduceMotion.addEventListener('change', motionChanged);
  function motionChanged() { setFlow(flow); }
  setModel(initial);
  resize();
  fit();

  return {setModel, setFlow, fit, show, dispose() {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    observer.disconnect();
    viewport.disconnect();
    abort.abort();detach();
    reduceMotion.removeEventListener('change', motionChanged);
    renderer.domElement.removeEventListener('webglcontextlost', contextLost);
    controls.dispose();
    clear();
    for (const material of Object.values(mats)) material.dispose();
    crop.geometry.dispose();crop.material.map.dispose();crop.material.dispose();
    mats.cup.alphaMap.dispose();mats.plug.map.dispose();mats.tray.bumpMap.dispose();mats.nutrient.bumpMap.dispose();
    concrete.dispose();
    light.shadow.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }};
}
