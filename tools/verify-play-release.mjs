// Read-only release verification against the local production build or a prepared emergency tree.
// Usage: node tools/verify-play-release.mjs https://myfarmtwin.com qa-artifacts/receipt.json dist HEAD
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const [target,out,root='dist',rev]=process.argv.slice(2);
const origin=new URL(target).origin;
assert.ok(/^https:\/\/(myfarmtwin\.com|[a-z0-9-]+\.myfarmtwin-com\.pages\.dev)$/.test(origin)||/^http:\/\/127\.0\.0\.1:\d+$/.test(origin));
assert.ok(resolve(out).startsWith(resolve('qa-artifacts')+sep));
const sha=data=>createHash('sha256').update(data).digest('hex');
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024}).trim();
if(rev)assert.match(rev,/^(HEAD|[a-f0-9]{7,40})$/);
const tree=rev?git('rev-parse',rev+':dist'):null;
const gitFiles=new Map(rev?git('ls-tree','-r',rev,'--','dist').split('\n').map(row=>[row.split('\t')[1],row.split(' ')[2].split('\t')[0]]):[]);
const receipt=JSON.parse(await readFile(resolve(root,'play/build-info.json'),'utf8'));
const paths=new Set(['/play/','/play/?engine=native','/play/glb/','/play/cozy/','/play/integrity/','/play/recovery/','/play/build-info.json','/play/glb/build-info.json','/play/cozy/build-info.json','/favicon.svg']);
const mime={html:['text/html'],css:['text/css'],js:['text/javascript','application/javascript'],json:['application/json'],jpg:['image/jpeg'],svg:['image/svg+xml'],webp:['image/webp'],png:['image/png'],glb:['model/gltf-binary','application/octet-stream']};
const version=(url,hash)=>url+'?v='+hash.slice(0,16);
paths.add(version('/play/cozy/style.css',receipt.cssSha256));
paths.add(version('/play/assets/models/world-manifest.json',receipt.manifestSha256));
for(const f of receipt.emitted)paths.add('/play/cozy/'+f.name);
for(const model of Object.values(receipt.assets))for(const glb of [model,model.lod?.far].filter(Boolean))paths.add(version(glb.url,glb.sha256));
for(const g of receipt.guide)paths.add(g.url);
const guide=await readFile(resolve(root,'play/guide/index.html'),'utf8');
for(const [,href] of guide.matchAll(/(?:src|href)="([^"]+)"/g)){
 const url=new URL(href,origin+'/play/guide/');
 if(url.pathname.startsWith('/play/guide/'))paths.add(url.pathname+url.search);
}
// Two bare section prefixes have always used the site's 404 page. Check that separately from the actual homepage links.
const legacy404=['/kolam-ikan/','/tanam-di-tanah/'];
const other=['/','/id/','/hydroponic/','/learn/','/kolam-ikan/artikel/kolam-bertingkat-1x2/?from=home','/tanam-di-tanah/desain/singkong/?from=home','/tanam-di-tanah/artikel/panen-singkong-harian/?from=home',...legacy404];
const archive=[];
for(const path of [...paths,...other]){
 const url=new URL(path,origin);
 assert.equal(url.origin,origin);
 const file=legacy404.includes(path)?'404.html':url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'');
 const source=await readFile(resolve(root,file));
 const hash=sha(source);
 if(rev){
  const blob=createHash('sha1').update('blob '+source.length+'\0').update(source).digest('hex');
  assert.equal(blob,gitFiles.get('dist/'+file),'Git bytes mismatch '+file);
 }
 const ext=file.split('.').pop();assert.ok(mime[ext],file);
 if(!other.includes(path)&&['html','js','css'].includes(ext)){
  const body=source.toString('utf8');
  assert.doesNotMatch(body,/https?:\/\/(?:localhost|127\.0\.0\.1)[:/]|sourceMappingURL=|qa-artifacts\//i,file);
 }
 archive.push({path,file,route:other.includes(path),bytes:source.length,hash,ext});
}
let index=0;
async function check(row,hot){
 const url=origin+row.path;
 const r=await fetch(url,{cache:hot?'default':'reload',redirect:'follow',signal:AbortSignal.timeout(50000),headers:hot?{}:{'cache-control':'no-cache'}});
 const raw=Buffer.from(await r.arrayBuffer()),hash=sha(raw),type=(r.headers.get('content-type')||'').split(';')[0];
 const cache=r.headers.get('cf-cache-status'),age=r.headers.get('age');
 const entryLink=!['/','/id/'].includes(row.path)||/href=["'](https:\/\/myfarmtwin\.com)?\/play\//.test(raw.toString('utf8'));
 const ok=r.status===(legacy404.includes(row.path)?404:200)&&r.url===url&&mime[row.ext].includes(type)&&row.hash===hash&&row.bytes===raw.length&&entryLink;
 return {ok,status:r.status,url:r.url,bytes:raw.length,sha256:hash,mime:type,entryLink,cache,age,cacheControl:r.headers.get('cache-control')};
}
const started=new Date().toISOString();
await Promise.all(Array.from({length:4},async()=>{
 while(index<archive.length){
  const row=archive[index++];row.attempts=[];
  for(let i=0;i<3;i++){
   try{
    const response=await check(row,false);
    row.attempts.push(response);
    if(response.ok)break;
   }catch(err){row.attempts.push({ok:false,error:err.cause?.code||err.message});}
  }
  row.ok=row.attempts.at(-1).ok;
  if(row.ok&&['/play/','/play/build-info.json','/play/guide/','/play/cozy/'+receipt.entry].includes(row.path)){
   try{row.repeat=await check(row,true);row.ok=row.repeat.ok;}
   catch(err){row.ok=false;row.repeat={ok:false,error:err.message};}
  }
 }
}));
const failed=archive.filter(row=>!row.ok);
const summary={origin,started,finished:new Date().toISOString(),entry:receipt.entry,manifest:receipt.manifestSha256,commit:rev?git('rev-parse',rev):null,tree,playTree:rev?git('rev-parse',rev+':dist/play'):null,
 baseline404:legacy404,total:archive.length,game:paths.size,glbs:archive.filter(a=>a.ext==='glb').length,passed:archive.length-failed.length,failed:failed.map(row=>row.path),retries:archive.filter(a=>a.attempts.length>1).length};
await writeFile(out,JSON.stringify({...summary,archive},null,2)+'\n');
console.log(JSON.stringify(summary));if(failed.length){console.error(JSON.stringify(failed.slice(0,3)));process.exitCode=1;}
