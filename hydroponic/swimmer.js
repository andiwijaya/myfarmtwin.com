import * as T from 'three';

// Body axis +X, total length in metres. A narrow caudal peduncle carries
// a separately articulated fin. Stripes follow the body, not the camera.
export function swimmer(length,variant=0,tilapia=false){
  const body=new T.Group();
  body.scale.setScalar(length);
  const canvas=document.createElement('canvas');
  canvas.width=384;canvas.height=192;
  const ctx=canvas.getContext('2d');
  const base=tilapia?'#909989':['#ee7521','#f8e5b7','#df5720','#ffc776'][variant%4];
  const wash=ctx.createLinearGradient(0,0,0,192);
  for(const [s,c] of [[0,tilapia?'#33463c':'#a94d19'],[.32,base],[.5,'#f4e5b6'],[.68,base],[1,tilapia?'#33463c':'#a94d19']])wash.addColorStop(s,c);
  ctx.fillStyle=wash;ctx.fillRect(0,0,384,192);
  if(tilapia)for(let i=0;i<8;i++){
    ctx.fillStyle='rgba(21,38,45,.34)';
    ctx.beginPath();ctx.ellipse(29+i*39,0,11,76-(i%3)*11,.1,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(29+i*39,192,11,73-(i%3)*9,-.1,0,7);ctx.fill();
  }
  if(!tilapia)for(let i=0;i<5;i++){
    ctx.fillStyle=variant%2?'#d4511f':'#fff2ce';
    ctx.beginPath();ctx.ellipse((i*77+variant*98)%368,i%2?188:10,27+i*3,29,.5,0,7);ctx.fill();
  }
  for(let j=0;j<=18;j++)for(let i=2;i<26;i++){
    ctx.strokeStyle='rgba(33,40,29,.28)';ctx.beginPath();
    ctx.arc(12*i+(j%2)*6,j*11,7,1.7,4.6);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,246,.36)';ctx.beginPath();
    ctx.arc(12*i+(j%2)*6,j*11,6,1.7,4.6);ctx.stroke();
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const skin=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.0012,roughness:.39,metalness:.12,side:T.DoubleSide});
  const pos=[],uv=[],idx=[],n=24;
  const profile=[[-.33,.043,.019],[-.26,.05,.025],[-.17,.095,.046],[-.04,.142,.075],[.08,.16,.087],[.2,.147,.081],[.32,.11,.067],[.43,.062,.04],[.497,.018,.019],[.5,0,0]];
  for(const [i,[x,h,w]] of profile.entries())for(let j=0;j<=n;j++){
    const a=2*Math.PI*j/n;
    pos.push(x,Math.cos(a)*h*(tilapia?1:.82),Math.sin(a)*w);
    uv.push((x+.33)/.83,j/n);
    const k=i*(n+1)+j;
    if(i&&j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
  function geometry(p,indices){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setIndex(indices);g.computeVertexNormals();
    return g;
  }
  const g=geometry(pos,idx);
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  body.add(new T.Mesh(g,skin));
  const membrane=new T.MeshStandardMaterial({color:tilapia?'#666d61':'#d0632f',side:T.DoubleSide,transparent:true,opacity:.87,roughness:.45});
  function fin(x,y,z,points){
    const triangles=[];
    const fan=[0,0,0];
    for(const [i,[a,b,c=0]] of points.entries()){
      fan.push(a,b,c);
      if(i)triangles.push(0,i,i+1);
    }
    const fin=new T.Mesh(geometry(fan,triangles),membrane);
    fin.position.set(x,y,z);body.add(fin);return fin;
  }
  const tail=fin(-.29,0,0,[[-.025,.042],[-.19,.129],[-.208,.088],[-.17,0],[-.21,-.103],[-.176,-.116],[-.025,-.042]]);
  fin(.04,.097,0,[[.17,.019],[.105,.102],[-.063,.105],[-.18,.083],[-.3,.023],[-.2,-.015]]);
  fin(-.055,-.083,0,[[.065,-.01],[-.145,-.067],[-.21,.01]]);
  const fins=[];
  for(const side of [-1,1]){
    fins.push(fin(.16,0,side*.074,[[-.02,-.053,side*.064],[-.15,-.075,side*.105],[-.108,.006,side*.058]]));
    for(const [size,col,dz] of [[.026,'#daa258',.064],[.018,'#0e151d',.073],[.005,'#ffffeb',.084]]){
      const eye=new T.Mesh(new T.SphereGeometry(size,10,8),new T.MeshStandardMaterial({color:col,roughness:.19}));
      eye.position.set(.34,.024,dz*side);body.add(eye);
    }
  }
  return {body,swim(t){
    const phase=t*(7.4+variant*.42)+variant*1.8;
    tail.rotation.y=.39*Math.sin(phase);
    fins.forEach((fin,i)=>fin.rotation.x=(i?1:-1)*(.15+.28*Math.sin(phase*.58)));
    body.rotation.z=.034*Math.sin(phase*.37);
  }};
}
