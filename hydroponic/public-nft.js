import {calculateDesign} from './engine.js';
import {number} from './drawings.js';
import {track} from './analytics.js';

const el=id=>document.getElementById(id);
const model=calculateDesign(JSON.parse(el('nft-design').textContent));
const open=el('open-nft'), pump=el('pump-toggle');
let createView, view, running=false, failed=false;

function show(active){
  el('model-canvas').hidden=!active;
  el('nft-cover').hidden=active;
  open.hidden=active;
  el('nft-tools').hidden=!active;
  el('nft-pump').hidden=!active;
}
function recover(){
  view?.dispose();
  view=null;
  failed=true;
  show(false);
  el('view-error').hidden=false;
  open.textContent='Coba lagi';
}
function update(){
  const flow=running?model.flowLpm:0;
  pump.setAttribute('aria-pressed',String(running));
  pump.textContent=running?'Matikan pompa':'Nyalakan pompa';
  el('live-flow').textContent=number(flow)+' L/menit';
  view?.setFlow(flow);
}
open.hidden=false;
open.addEventListener('click',async()=>{
  open.disabled=true;
  el('view-error').hidden=true;
  el('view-loading').hidden=false;
  try {
    const url=new URL('./view3d.js',import.meta.url);
    url.search=new URL(import.meta.url).search;
    if(failed)url.searchParams.set('retry',Date.now());
    createView??=(await import(url.href)).createView;
    show(true);
    view=createView(el('model-canvas'),model,recover);
    view.show(true);
    update();
    pump.focus({preventScroll:true});
  } catch { recover(); }
  finally { open.disabled=false; el('view-loading').hidden=true; }
});
pump.addEventListener('click',()=>{
  running=!running;
  if(running)track('hydro_simulation_start',model.design.id,'design');
  update();
});
