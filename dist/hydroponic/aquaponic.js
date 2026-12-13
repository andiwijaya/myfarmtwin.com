import {aquaponic} from './aquaponic-design.js?v=238dedbd7a26';
import {createCompatibleView} from './aquaponic-compatible.js?v=238dedbd7a26';
import {track} from './analytics.js';

const get = id => document.getElementById(id);
const start = get('aqua-start');
const stage = get('aqua-stage');
const canvas = get('aqua-canvas');
const cover = get('aqua-cover');
const toolbar = get('aqua-toolbar');
const loading = get('aqua-loading');
const error = get('aqua-error');
const quality = get('aqua-quality');
const rendererNote = get('aqua-renderer-note');
const empty = get('aqua-empty');
const filled = get('aqua-filled');
const flow = get('aqua-flow');
const status = get('aqua-status');
const filterButton = get('aqua-focus-filter');
const filterTabs = get('aqua-filter-tabs');
const filterNote = get('aqua-filter-note');
const filterOptions = [...filterTabs.querySelectorAll('[data-filter-focus]')];

const trace=get('aqua-trace');
let guide=true;
const steps=[...document.querySelectorAll('[data-step]')];
let active;
let pending;
let detailFactory;
let attempts=0;
let hasContents = true;
let hasFlow = true;
let focus = 'all';
let lastFilter = 'solids';

function trackFlow() { track('hydro_simulation_start', aquaponic.design.id, 'aquaponics'); }

function display() {
  active?.view.setState({hasContents, hasFlow});
  stage.dataset.contents = hasContents ? 'filled' : 'empty';
  stage.dataset.flow = hasFlow ? 'on' : 'off';
  empty.setAttribute('aria-pressed', String(!hasContents));
  filled.setAttribute('aria-pressed', String(hasContents));
  flow.setAttribute('aria-pressed', String(hasFlow));
  flow.disabled = !hasContents;
  flow.textContent = hasFlow ? 'Jeda aliran' : 'Jalankan aliran';
  status.textContent = !hasContents ? 'Instalasi kosong' : hasFlow ? 'Terisi · air bersirkulasi' : 'Terisi · aliran dijeda';
}

function focusView(next) {
  focus = next;
  for(const step of steps)step.setAttribute('aria-pressed',String(step.dataset.step===next));
  const selected=steps.find(step=>step.dataset.step===next);
  get('aqua-step').textContent=selected?selected.querySelector('strong').textContent+' · '+selected.querySelector('span').textContent:'';
  const isFilter = next === 'solids' || next === 'bio';
  stage.dataset.focus = next;
  filterTabs.hidden = !isFilter;
  filterButton.setAttribute('aria-expanded', String(isFilter));
  for (const option of filterOptions) option.setAttribute('aria-pressed', String(option.dataset.filterFocus === next));
  if (isFilter) {
    lastFilter = next;
    filterNote.textContent = next === 'solids'
      ? 'Ikuti titik putih dari inlet ke tabung tengah, turun ke bawah tabung, lalu naik ke talang limpah dan keluar ke Drum 2. Pipa cokelat adalah kuras tertutup.'
      : 'Ikuti titik putih dari inlet bawah, naik lewat media ke saringan, lalu turun ke pipa outlet menuju talang tanam. Gelembung menunjukkan aerasi dari dasar.';
    active?.view.focusFilter(next);
  } else if (next === 'pond') {
    active?.view.focusPond();
  } else if(next==='beds'||next==='return'){
    active?.view.focusPath(next);
  } else {
    active?.view.fit();
  }
}

function selectDrum(id) {
  focusView(id);
  if (stage.getBoundingClientRect().bottom > window.innerHeight) filterTabs.scrollIntoView({block:'start'});
}

function makeLayer() {
  const layer = document.createElement('div');
  // Keep the backing surface bounded even if a browser has older presentation CSS.
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;visibility:hidden';
  layer.setAttribute('aria-hidden', 'true');
  canvas.append(layer);
  return layer;
}

function discard(scene) {
  scene?.view?.dispose();
  scene?.layer?.remove();
}

function show(scene, fish, plants) {
  const previous = active;
  active = scene;
  scene.layer.style.visibility = 'visible';
  scene.layer.removeAttribute('aria-hidden');
  discard(previous);
  stage.dataset.renderer = scene.mode;
  stage.dataset.fish = String(fish);
  stage.dataset.plants = String(plants);
  quality.textContent = scene.mode === 'webgl' ? 'Mode ringan' : 'Detail tinggi';
  trace.hidden=scene.mode!=='webgl';
  scene.view.setTrace?.(guide);
  error.hidden = true;
  cover.hidden = true;
  toolbar.hidden = false;
  start.hidden = true;
  focusView(focus);
  display();
}

function lightView(note) {
  const layer = makeLayer();
  canvas.hidden = false;
  try {
    const view = createCompatibleView(layer);
    show({layer, view, mode:'compatible'}, view.fish, view.plants);
    rendererNote.textContent = note;
    return true;
  } catch {
    layer.remove();
    if (!active?.view) canvas.hidden = true;
    error.hidden = false;
    return false;
  }
}

function clearPending(scene) {
  if (pending !== scene) return false;
  clearTimeout(scene.timer);
  pending = null;
  start.disabled = false;
  quality.disabled = false;
  loading.hidden = true;
  return true;
}

function loseDetail(scene) {
  if (clearPending(scene)) {
    discard(scene);
    if (active) {
      rendererNote.textContent = 'Detail tinggi belum bisa dimuat. Mode ringan tetap aktif.';
    } else if (lightView('Detail tinggi belum bisa dimuat. Mode ringan aktif.')) {
      scene.onReady?.();
    }
  } else if (active === scene && !lightView('Tampilan beralih ke mode ringan setelah WebGL terputus.')) {
    discard(active);
    active = null;
    canvas.hidden = true;
    cover.hidden = false;
    toolbar.hidden = true;
    start.hidden = false;
  }
}

async function detailView(onReady) {
  if (pending) return;
  const scene = {mode:'webgl', onReady};
  pending = scene;
  start.disabled = true;
  quality.disabled = true;
  loading.hidden = false;
  error.hidden = true;
  canvas.hidden = false;
  rendererNote.textContent = '';
  scene.timer = setTimeout(() => loseDetail(scene), 8500);
  try {
    const detail = new URL('./aquaponic-view.js', import.meta.url);
    detail.search = new URL(import.meta.url).search;
    if(attempts++)detail.searchParams.set('retry',attempts);
    detailFactory??=(await import(detail.href)).createAquaponicView;
    if (pending !== scene) return;
    scene.layer = makeLayer();
    scene.view = detailFactory(scene.layer, () => loseDetail(scene));
    scene.view.setState({hasContents:false,hasFlow:false});
    const assets = await scene.view.ready;
    if (pending !== scene) return;
    if (!assets.fish || assets.plants !== aquaponic.holeCount) return loseDetail(scene);
    clearPending(scene);
    show(scene, assets.fish, assets.plants);
    rendererNote.textContent = 'Detail tinggi aktif.';
    onReady?.();
  } catch {
    loseDetail(scene);
  }
}

start.addEventListener('click', () => {
  if (active) return;
  detailView(() => {
    trackFlow();
    if (stage.getBoundingClientRect().bottom > window.innerHeight) get('simulasi').scrollIntoView({block:'start'});
    filled.focus({preventScroll:true});
  });
});

quality.addEventListener('click', () => {
  if (!active) return;
  if (active.mode === 'webgl') {
    lightView('Mode ringan aktif.');
  } else {
    detailView(() => quality.focus({preventScroll:true}));
  }
});

trace.addEventListener('click',()=>{
  guide=!guide;
  trace.textContent=guide?'Sembunyikan jejak':'Tampilkan jejak';
  trace.setAttribute('aria-pressed',String(guide));
  active?.view.setTrace?.(guide);
});

empty.addEventListener('click', () => {
  hasContents = false;
  hasFlow = false;
  display();
});

filled.addEventListener('click', () => {
  if (!hasContents) {
    hasContents = true;
    hasFlow = true;
    trackFlow();
    display();
  }
});

flow.addEventListener('click', () => {
  hasFlow = !hasFlow;
  if (hasFlow) trackFlow();
  display();
});

for(const step of steps)step.addEventListener('click',()=>{
  focusView(step.dataset.step);
  if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'start'});
});
get('aqua-fit').addEventListener('click', () => focusView('all'));
get('aqua-focus-pond').addEventListener('click', () => focusView('pond'));
filterButton.addEventListener('click', () => filterTabs.hidden ? selectDrum(lastFilter) : focusView('all'));
for (const option of filterOptions) option.addEventListener('click', () => selectDrum(option.dataset.filterFocus));
get('aqua-print').addEventListener('click', () => {
  track('hydro_print_click', aquaponic.design.id, 'aquaponics');
  window.print();
});

detailView();
