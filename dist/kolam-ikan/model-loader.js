const start = document.querySelector('#pond-model-start');
const stage = document.querySelector('#pond-model-stage');
const poster = document.querySelector('#pond-model-poster');
const toolbar = document.querySelector('#pond-model-controls');
const caption = document.querySelector('#pond-model-caption');
const status = document.querySelector('#pond-model-status');
const toggle = document.querySelector('#pond-model-motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

start.hidden = false;

start.addEventListener('click', async () => {
  start.disabled = true;
  status.textContent = 'Memuat model kolam…';
  try {
    const {createPondView} = await import('./pond-view.js?v=add25f196507');
    stage.hidden = false;
    const view = createPondView(stage, available => {
      stage.hidden = !available;
      poster.hidden = available;
      toolbar.hidden = !available;
      status.textContent = available ? '' : 'Tampilan 3D terputus. Render kolam tersedia di atas.';
    });
    poster.hidden = true;
    toolbar.hidden = false;
    start.hidden = true;
    status.textContent = '';
    caption.textContent = 'Geser untuk memutar. Gulir atau cubit untuk memperbesar model.';

    let moving = !reducedMotion.matches;
    function updateMotion() {
      toggle.textContent = moving ? 'Jeda animasi' : 'Putar animasi';
      view.setMoving(moving);
    }
    toggle.addEventListener('click', () => {
      moving = !moving;
      updateMotion();
    });
    toolbar.querySelector('#pond-model-left').addEventListener('click', () => view.rotate(Math.PI / 6));
    toolbar.querySelector('#pond-model-right').addEventListener('click', () => view.rotate(-Math.PI / 6));
    toolbar.querySelector('#pond-model-reset').addEventListener('click', view.resetCamera);
    updateMotion();
    toggle.focus({preventScroll: true});
  } catch {
    stage.hidden = true;
    start.disabled = false;
    start.textContent = 'Coba lagi';
    status.textContent = 'Model 3D belum bisa dibuka di browser ini. Lihat render dan denah di artikel ini.';
  }
});
