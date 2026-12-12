import * as THREE from 'three';

/** @typedef {import('./cozy-world.js').CozyWorld} World */
/** @typedef {import('./cozy-domain.js').Placement} Item */

/** Clone only materials that will change on an individual instance.
 * @param {World} world @param {THREE.Mesh} mesh */
function unique(world,mesh){
 if(!mesh.userData.ownedMaterials){
  const many=Array.isArray(mesh.material);
  const parts=(Array.isArray(mesh.material)?mesh.material:[mesh.material]).map((/** @type {THREE.Material} */mat)=>{
   const copy=mat.clone();world.ownedMaterials.add(copy);return copy;
  });
  mesh.material=many?parts:parts[0];
  mesh.userData.ownedMaterials=true;
 }
 return /** @type {THREE.MeshStandardMaterial} */(mesh.material);
}

/** @param {World} world @param {THREE.Group} group @param {number} water */
export function shadeSoil(world,group,water){
 const wet=THREE.MathUtils.smoothstep(water,6,44);
 if(group.userData.moisture===wet)return;
 group.userData.moisture=wet;
 group.traverse(node=>{
  if(!(node instanceof THREE.Mesh)||!/loam|soil_furrow|cultivated_soil/i.test(node.name+' '+node.material.name))return;
  const mat=unique(world,node);
  mat.color.setRGB(1.12-.72*wet,.99-.67*wet,.81-.49*wet);
  mat.roughness=1-wet*.53;
 });
}

/** Roofs are removable in interior mode. Make the front edge translucent
 * when the player selects an enclosure without switching the camera inside.
 * @param {World} world @param {THREE.Group} group @param {boolean} active */
export function shelterView(world,group,active){
 if(active===!!group.userData.careView)return;
 group.userData.careView=active;
 group.traverse(node=>{
  if(!(node instanceof THREE.Mesh))return;
  let part=node.parent,roof=false,frame=false;
  while(part&&part!==group){
   roof ||= /^roof($|_)/.test(part.name);
   frame ||= /^frame($|_)/.test(part.name);
   part=part.parent;
  }
  if(!roof&&!frame)return;
  const mat=unique(world,node);
  mat.transparent=active;
  mat.opacity=active?(roof?.15:.52):1;
  mat.depthWrite=!active;
  mat.needsUpdate=true;
  node.castShadow=!active;
 });
}

/** All receivers share one authored GLB mesh. A soft falloff avoids dark
 * rectangles and gives every movable building a matching worn entryway. */
export class GroundDetails {
 /** @param {World} world */
 constructor(world){
  this.world=world;
  const template=world.models.get('props').scene.getObjectByName('contact_receiver');
  if(!template)throw Error('Missing GLB contact receiver');
  this.geometry=template.geometry;
  this.group=new THREE.Group();
  this.group.name='ground_details';
  world.scene.add(this.group);
  this.layout='';
 }
 clear(){
  for(const mesh of this.group.children){
   if(mesh instanceof THREE.InstancedMesh){mesh.dispose();mesh.material.dispose();}
  }
  this.group.clear();
 }
 /** @param {THREE.Matrix4[]} transforms @param {boolean} soil */
 add(transforms,soil){
  if(!transforms.length)return;
  const material=new THREE.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{soil:{value:soil?1:0}},
   vertexShader:`varying vec2 patchUV;
    void main(){patchUV=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);}`,
   fragmentShader:`varying vec2 patchUV;
    uniform float soil;
    void main(){
     vec2 p=abs(patchUV-.5)*2.;
     float g=sin(25.*p.x+9.*p.y)*sin(16.*p.y-7.*p.x);
     float d=mix(pow(pow(p.x,5.)+pow(p.y,5.),.20),length(p)+.05*g,soil);
     float falloff=1.-smoothstep(.36,1.,d);
     gl_FragColor=vec4(mix(vec3(.019,.014,.007),vec3(.38,.215,.096)+.029*g,soil),falloff*mix(.48,.76,soil));
     #include <colorspace_fragment>
    }`
  });
  const layer=new THREE.InstancedMesh(this.geometry,material,transforms.length);
  layer.userData.glbAsset=this.world.manifest.assets.props.url;
  layer.renderOrder=soil?-3:-2;
  transforms.forEach((matrix,i)=>layer.setMatrixAt(i,matrix));
  layer.computeBoundingSphere();
  this.group.add(layer);
 }
 /** @param {Item[]} items */
 sync(items){
  const signature=JSON.stringify(items);
  if(this.layout===signature)return;
  this.layout=signature;
  this.clear();
  const contact=[],entries=[];
  for(const item of items){
   const {x,z,kind,rotation}=item;
   if(kind==='path'||kind==='grass')continue;
   const size=this.world.buildingSize(kind);
   const [w,d]=size??(kind==='bed'?[1.6,1.96]:kind==='fence'?[2,.25]:[1.16,1.16]);
   const shadow=new THREE.Matrix4().makeRotationY(rotation);
   shadow.scale(new THREE.Vector3(w+.74,1,d+.74)).setPosition(x,.009,z);
   contact.push(shadow);
   if(!size||kind==='pond')continue;
   const door=new THREE.Matrix4().makeRotationY(rotation);
   const distance=d/2+.36;
   door.scale(new THREE.Vector3(3.9,1,3.7)).setPosition(x+Math.sin(rotation)*distance,.007,z+Math.cos(rotation)*distance);
   entries.push(door);
  }
  this.add(entries,true);this.add(contact,false);
 }
 dispose(){this.clear();this.group.removeFromParent();}
}

/** @param {number} hour @param {string} weather */
export function daylightAt(hour,weather){
 const day=THREE.MathUtils.smoothstep(hour,4,9)*(1-THREE.MathUtils.smoothstep(hour,16,20));
 const dusk=Math.max(0,1-Math.min(Math.abs(hour-6),Math.abs(hour-18))/3);
 const clouds=weather==='rainy'?.55:weather==='cloudy'?.78:1;
 const sun=new THREE.Color('#b9c9ff').lerp(new THREE.Color('#fff6db'),day).lerp(new THREE.Color('#ffd290'),dusk);
 return {sun,strength:(.67+2.65*day+1.52*dusk)*clouds,sky:1.16+day*.53+dusk*.36,
  exposure:.92+.14*day+.155*dusk,night:hour<6||hour>=18,far:weather==='rainy'?340:weather==='cloudy'?630:980};
}
