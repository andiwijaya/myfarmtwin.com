export {};
// Verify published resources without reading or modifying any farm progress.
const status=document.getElementById('integrity-status'),report=document.getElementById('integrity-report');
/** @param {ArrayBuffer} bytes */
async function hash(bytes){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');}
/** @param {string} url @param {string} sha256 */
function version(url,sha256){return url+'?v='+sha256.slice(0,16);}
try{
 const path='/play/build-info.json';
 const response=await fetch(path,{cache:'reload',redirect:'error'});
 if(!response.ok)throw Error('Build receipt missing');
 const raw=await response.arrayBuffer();
 const receipt=JSON.parse(new TextDecoder().decode(raw)),receiptSha=await hash(raw);
 const css='/play/cozy/style.css',manifest='/play/assets/models/world-manifest.json';
 const files=[
  ...['/play/','/play/glb/','/play/cozy/'].map(url=>({url,sha256:receipt.htmlSha256})),
  {url:'/play/recovery/',sha256:receipt.recoverySha256},
  {url:'/play/integrity/',sha256:receipt.integritySha256},
  ...[path,'/play/cozy/build-info.json','/play/glb/build-info.json'].map(url=>({url,sha256:receiptSha})),
  {url:version(css,receipt.cssSha256),sha256:receipt.cssSha256},
  {url:version(manifest,receipt.manifestSha256),sha256:receipt.manifestSha256},
  ...receipt.emitted.map((/** @type {any} */ f)=>({url:'/play/cozy/'+f.name,...f})),
  ...Object.values(receipt.assets).flatMap((/** @type {any} */ a)=>[a,a.lod?.far].filter(Boolean))
   .map((/** @type {any} */ a)=>({...a,url:version(a.url,a.sha256)})),
  ...(receipt.guide||[])
 ];
 /** @type {Record<string,RegExp>} */const mimes={html:/^text\/html$/,css:/^text\/css$/,js:/^(application|text)\/javascript$/,json:/^application\/json$/,jpg:/^image\/jpeg$/,webp:/^image\/webp$/,png:/^image\/png$/,svg:/^image\/svg\+xml$/,glb:/^(model\/gltf-binary|application\/octet-stream)$/};
 /** @type {any[]} */const results=[];
 let index=0;
 await Promise.all(Array.from({length:3},async()=>{
  while(index<files.length){
   const file=files[index++],url=file.url;
   if(typeof url!=='string'||!url.startsWith('/play/')||url.includes('..')||url.includes('\\'))throw Error('Unsafe resource URL');
   const pathname=new URL(url,location.origin).pathname;
   const ext=pathname.endsWith('/')?'html':pathname.split('.').pop()||'';
   const r=await fetch(url,{cache:'reload',redirect:'error'});
   const bytes=await r.arrayBuffer(),actual=await hash(bytes),mime=r.headers.get('content-type')||'';
   const ok=r.status===200&&actual===file.sha256&&(!file.bytes||bytes.byteLength===file.bytes)&&!!mimes[ext]?.test(mime.split(';')[0]);
   results.push({url,status:r.status,bytes:bytes.byteLength,mime,sha256:actual,expected:file.sha256,ok,ext});
   if(status)status.textContent='Checked '+results.length+' / '+files.length;
  }
 }));
 const result={kind:'myfarmtwin-internal-browser-integrity-v3',origin:location.origin,entry:receipt.entry,manifestSha256:receipt.manifestSha256,receiptSha,files:results.length,glbs:results.filter(f=>f.ext==='glb').length,ok:results.every(f=>f.ok),results:results.sort((a,b)=>a.url.localeCompare(b.url))};
 if(report)report.textContent=JSON.stringify(result,null,2);
 if(status)status.textContent=result.ok?'PASS — all deployed bytes match the release receipt':'FAIL — resource mismatch';
 document.body.dataset.integrity=result.ok?'pass':'fail';
}catch(error){if(status)status.textContent='FAIL — '+(error instanceof Error?error.message:'Release check failed');document.body.dataset.integrity='fail';}
