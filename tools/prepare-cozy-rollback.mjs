import {readFile,writeFile,mkdir,cp} from 'node:fs/promises';
import {resolve,relative,sep} from 'node:path';
import {createHash} from 'node:crypto';
// A safe emergency release keeps the compatible recovery reader and all local data.
// It disables the 3D default entry while the graphical release is repaired.
const root=process.cwd(),target=resolve(root,process.argv[2]||'qa-artifacts/cozy-world/rollback/dist');
if(!target.startsWith(resolve(root,'qa-artifacts/cozy-world')+sep))throw Error('Rollback output must remain inside QA workspace');
await mkdir(resolve(target,'..'),{recursive:true});
await mkdir(target); // Require a fresh directory, never overlay an earlier candidate.
await cp(resolve(root,'dist'),target,{recursive:true});
const html=await readFile(resolve(root,'dist/play/recovery/index.html'));
for(const path of ['play/index.html','play/glb/index.html','play/cozy/index.html'])await writeFile(resolve(target,path),html);
const source=JSON.parse(await readFile(resolve(root,'dist/play/build-info.json'),'utf8'));
if(source.saveVersion!==3 || !source.emitted.some(file=>file.name===source.recoveryEntry))throw Error('Expected a V3 recovery reader');
const receipt={...source,kind:'myfarmtwin-cozy-recovery-v3',sourceEntry:source.entry,entry:source.recoveryEntry,
 htmlSha256:createHash('sha256').update(html).digest('hex'),
 preservesKeys:['myfarmtwin.cozy.save.v2','myfarmtwin.cozy.before-upgrade.v3','myfarmtwin.cozy.backup.v2','myfarmtwin.save.v1','myfarmtwin.glb.layout.v1'],
 mode:'read-export-and-explicit-legacy-recovery',recoveryTestURL:'/play/recovery/'};
for(const name of ['play/build-info.json','play/glb/build-info.json','play/cozy/build-info.json'])await writeFile(resolve(target,name),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({output:relative(root,target),entry:receipt.entry,hash:receipt.htmlSha256,mode:receipt.mode}));
