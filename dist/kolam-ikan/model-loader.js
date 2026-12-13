const start = document.querySelector('#pond-model-start');
const stage = document.querySelector('#pond-model-stage');
const poster = document.querySelector('#pond-model-poster');
const toolbar = document.querySelector('#pond-model-controls');
const caption = document.querySelector('#pond-model-caption');
const status = document.querySelector('#pond-model-status');
const toggle = document.querySelector('#pond-model-motion');
const focusTools=document.getElementById('pond-focus');
let retries=0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

async function loadModel(userInitiated) {
  start.disabled = true;
  status.textContent = 'Memuat model kolam…';
  try {
    const url=new URL('./pond-view.js?v=7da225a887ad',import.meta.url);
    if(retries++)url.searchParams.set('retry',retries);
    const {createPondView} = await import(url.href);
    stage.hidden = false;
    const view = createPondView(stage, available => {
      stage.hidden = !available;
      poster.hidden = available;
      toolbar.hidden = focusTools.hidden = !available;
      status.textContent = available ? '' : 'Tampilan 3D terputus. Render kolam tersedia di atas.';
    });
    poster.hidden = true;
    toolbar.hidden = focusTools.hidden = false;
    start.hidden = true;
    view.resetCamera();
    caption.textContent = 'Pilih bak untuk melihat kedalaman dan volumenya. Gunakan tombol kamera atau panah kiri dan kanan.';

    let moving = userInitiated || !reducedMotion.matches;
    function updateMotion() {
      toggle.textContent = moving ? 'Jeda animasi' : 'Putar animasi';
      view.setMoving(moving);
    }
    toggle.addEventListener('click', () => {
      moving = !moving;
      updateMotion();
    });
    reducedMotion.addEventListener('change', event => {
      if (!event.matches) return;
      moving = false;
      updateMotion();
    });
    toolbar.querySelector('#pond-model-left').addEventListener('click', () => view.rotate(Math.PI / 6));
    toolbar.querySelector('#pond-model-right').addEventListener('click', () => view.rotate(-Math.PI / 6));
    toolbar.querySelector('#pond-model-reset').addEventListener('click', view.resetCamera);
    updateMotion();
    if (userInitiated) toggle.focus({preventScroll: true});
  } catch {
    stage.hidden = true;
    start.disabled = false;
    start.hidden = false;
    start.textContent = 'Coba lagi';
    status.textContent = 'Model 3D belum bisa dibuka di browser ini. Lihat render dan denah di artikel ini.';
  }
}

start.addEventListener('click', () => loadModel(true));

if (reducedMotion.matches || typeof IntersectionObserver !== 'function') {
  start.hidden = false;
} else {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (reducedMotion.matches) {
      start.hidden = false;
      return;
    }
    void loadModel(false);
  });
  observer.observe(poster);
}
