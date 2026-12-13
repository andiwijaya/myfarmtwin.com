import {artUrl, card, illustration} from '../hydroponic/editorial.js';
import {page} from '../hydroponic/pages.js';

const designId = 'kolam-bertingkat-1x2';
export const pondArticlePath = `/kolam-ikan/artikel/${designId}/`;
const assets = '/kolam-ikan/assets/';
const cover = `${assets}kolam-tiga-tingkat-3d-r1.webp`;
const thumbnail = `${assets}kolam-tiga-tingkat-mini-r1.webp`;
const drawing = `${assets}denah-kolam-tiga-tingkat-r1.png`;
export const pondImages = [cover, thumbnail, drawing];

const title = 'Desain Kolam Ikan Bertingkat 1 × 2 Meter';
const description = 'Rancang kolam ikan tiga tingkat dengan kolam utama 1 × 2 meter. Lihat animasi 3D, denah ukuran bak, pancuran pipa, serta spesifikasi pompa dan filter.';
const date = '2026-12-06';
const domain = 'https://myfarmtwin.com';
const care = 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-coldwater-fish/how-to-look-after-pond-fish/';
const oaseHead = 'https://www.oase.com/en-US/pond-and-water-garden/how-to-guides/how-to-calculate-total-dynamic-head';
const oaseSet = 'https://www.oase.com/en/pond-and-water-garden/filtoclear-set-5000-oc-int';
const pondFlow = 'https://www.aquascapeinc.com/pond-pumps';

function sharePond(name, label, caption=label) {
  return `<button type="button" class="design-share" aria-haspopup="dialog" aria-label="${label}" data-share-path="${pondArticlePath}" data-share-title="${name}">${caption}</button>`;
}

export function pondHome(english) {
  const name = english ? 'Three-Tier Fish Pond' : 'Desain Kolam Ikan 3 Tingkat';
  const label = english ? '1 × 2 m main pond · 1,320 L total (ID)' : 'Bak utama 1 × 2 m · Total 1.320 L';
  return `<li><a class="home-food-tile" href="${pondArticlePath}?from=home" hreflang="id" data-hydro-event="food_example_click" data-hydro-id="${designId}" data-hydro-source="home">${card('kolam')}<span><b>${name}</b><small>${label}</small><em>${english?'See water flow':'Lihat aliran'} ↗</em></span></a>${sharePond(name, english ? 'Share pond guide' : 'Bagikan panduan kolam',english?'Share':'Bagikan')}</li>`;
}

export function pondArticlePage(assetVersion) {
  return page({title, description, path: pondArticlePath, image:artUrl('kolam',768), assetVersion, sharing: true,
    entryPath: '/kolam-ikan/article-analytics.js', cssPath: '/kolam-ikan/article.css', bodyClass: 'pond-guide',
    navigation: '<a href="/id/#home-food-examples">Contoh desain</a><a href="#pompa-filter">Pompa dan filter</a>',
    footerNavigation: '<a href="/id/#home-food-examples">Contoh desain</a><a href="/hydroponic/desain/akuaponik-nila/">Akuaponik nila</a>',
    structuredData: {
      '@context': 'https://schema.org', '@type': 'Article', inLanguage: 'id', headline: title, description,
      image: domain+artUrl('kolam',768), mainEntityOfPage: `${domain}${pondArticlePath}`, datePublished: date,
      author: {'@type': 'Organization', name: 'MyFarmTwin', url: domain},
      publisher: {'@type': 'Organization', name: 'MyFarmTwin', url: domain}
    },
    body: `<main id="main" class="article-body">
      <header>
        <p class="eyebrow">Desain kolam ikan</p>
        <h1>${title}</h1>
        <p class="lead">Kolam utama 1 × 2 meter di depan, dua bak lebih pendek di belakang, dan air turun lewat dua baris pancuran pipa. Pelajari ukuran, tata letak, dan sirkulasi sebelum menentukan lokasi serta membeli peralatan.</p>
        <p class="small">MyFarmTwin · <time datetime="${date}">6 Desember 2026</time></p>
      </header>
      <section id="model-3d" aria-labelledby="pond-model-title">
        <h2 id="pond-model-title">Animasi kolam 3D</h2>
        <div class="actions pond-model-actions">
          <button id="pond-model-start" class="button primary" type="button" aria-controls="pond-model-stage" hidden>Mainkan animasi 3D</button>
          <div id="pond-model-controls" class="actions" role="group" aria-label="Kontrol model 3D" hidden>
            <button id="pond-model-motion" class="button primary" type="button">Jeda animasi</button>
            <button id="pond-model-left" class="button" type="button">Putar kiri</button>
            <button id="pond-model-right" class="button" type="button">Putar kanan</button>
            <button id="pond-model-reset" class="button" type="button">Sudut awal</button>
            <div data-camera-tools></div>
          </div>
        </div>
        <p id="pond-model-status" class="small" role="status"></p>
        <figure>
          <img id="pond-model-poster" src="${cover}" width="1440" height="810" alt="Render 3D kolam ikan beton arang dengan tiga tingkat berjajar dan dua deretan pancuran pipa" fetchpriority="high" decoding="async">
          <div id="pond-model-stage" class="pond-model-stage" hidden></div>
          <figcaption id="pond-model-caption" class="small">Render konsep kolam tiga tingkat dengan beton arang doff.</figcaption>
        </figure>
        <div class="scene-tools" id="pond-focus" hidden>
          <div class="focus-row"><button type="button" data-basin="all" aria-pressed="true">Semua bak</button><button type="button" data-basin="0">Utama</button><button type="button" data-basin="1">Tengah</button><button type="button" data-basin="2">Atas</button><button type="button" data-basin="side">Samping</button></div>
          <p><a href="#denah">Lihat ukuran bak</a> · <a href="#pompa-filter">Pompa dan filter</a></p>
        </div>
        <script type="module" src="/kolam-ikan/model-loader.js?v=${assetVersion}"></script>
      </section>
      <div class="actions"><a class="button primary" href="#denah">Lihat denah dan ukuran</a>${sharePond('Desain Kolam Ikan 3 Tingkat', 'Bagikan artikel')}</div>

      <section id="denah">
        <h2>Denah kolam ikan tiga tingkat</h2>
        <p>Ketiga bak berjajar searah dan memiliki lebar bersih 1 meter. Perkirakan badan kolam sekitar <strong>3,75 × 1,30 meter</strong> dengan alokasi dinding 15 cm pada denah. Siapkan kira-kira <strong>4,5 × 2,2 meter</strong> untuk badan kolam, filter dan akses servis. Sesuaikan tebal dinding dan fondasi dengan kondisi tanah serta beban air.</p>
        <div class="table-wrap"><table class="bill-table">
          <thead><tr><th scope="col">Bak</th><th scope="col">Lebar × panjang</th><th scope="col">Kedalaman air</th><th scope="col">Volume</th></tr></thead>
          <tbody>
            <tr data-basin-row="0"><th scope="row">Utama</th><td>1 × 2 m</td><td>50 cm</td><td>1.000 L</td></tr>
            <tr data-basin-row="1"><th scope="row">Tengah</th><td>1 × 0,65 m</td><td>30 cm</td><td>195 L</td></tr>
            <tr data-basin-row="2"><th scope="row">Atas</th><td>1 × 0,50 m</td><td>25 cm</td><td>125 L</td></tr>
          </tbody>
        </table></div>
        <p>Volume geometris air <strong>±1.320 liter</strong> pada elevasi operasi. Kolam utama menampung ikan. Bak tengah dan atas meneruskan aliran ke pancuran berikutnya. Jika ketiga bak dibuat sedalam 50 cm, volume geometris naik menjadi ±1.575 liter.</p>
        <figure>
          <img src="${drawing}" width="1870" height="1360" alt="Denah dan potongan memanjang dengan kedalaman air 50, 30, dan 25 cm serta beda muka air 25 cm pada setiap pancuran" loading="lazy" decoding="async">
          <figcaption class="small"><a href="${drawing}" download data-hydro-event="food_plan_download" data-hydro-id="${designId}" data-hydro-source="article">Unduh denah dan potongan kolam (PNG)</a></figcaption>
        </figure>
      </section>

      <section>
        <h2>Kedalaman dan pilihan ikan</h2>
        <p>Air sedalam <strong>50 cm</strong> di bak utama masuk rentang acuan OATA untuk ikan kolam seperti komet dan shubunkin. Jika lokasi sangat terpapar matahari, pertimbangkan memperdalam bak utama ke 60 cm dan menyediakan teduh parsial. Kedalaman 60 cm menambah sekitar 200 liter sekaligus memberi ikan zona yang lebih dalam.</p>
        <p>Untuk koi dewasa, OATA menyarankan kedalaman lebih dari 90 cm dan volume kolam setidaknya 4.500 liter. Gunakan patokan itu untuk menentukan ukuran ulang jika koi dewasa menjadi tujuan utama. <a href="${care}">Panduan ikan kolam OATA</a></p>
      </section>

      <section id="pompa-filter">
        <h2>Spek pompa, filter, dan pancuran</h2>
        ${illustration('pancuran')}
        <p><strong>Skema sirkulasi</strong> · kolam utama → pompa → filter → bak atas → bak tengah → kolam utama. Taruh filter di sisi atau belakang sehingga media dan saluran cuci mudah dijangkau.</p>
        <ul>
          <li><strong>Pompa kolam untuk operasi kontinu.</strong> Targetkan debit aktual <strong>3.000–4.000 L/jam</strong> di bak atas, atau sekitar 2,3–3 kali volume sistem per jam. Beda tinggi statis dari permukaan bak utama ke ujung pipa suplai sekitar 0,6 m. Gunakan <strong>1,2–1,8 m total head</strong> sebagai perkiraan awal dengan pipa, belokan, dan filter. Pilih unit dari kurva pompa pada titik kerja tersebut, lalu ukur debit terpasang. <a href="${oaseHead}">Perhitungan total head OASE</a> · <a href="${pondFlow}">Panduan pemilihan pompa Aquascape</a></li>
          <li><strong>Filter mekanis dan biologis.</strong> Gunakan saringan masuk pada pompa dan filter kolam yang bisa dicuci untuk menahan padatan serta menyediakan media bakteri. Cari rating sekitar <strong>2.000–3.000 L untuk kolam berisi ikan</strong> dan batas debit sekurangnya 4.000 L/jam. Sebagai acuan kelas alat, OASE FiltoClear 5000 memiliki rating 2.500 L untuk kolam dengan ikan, debit maksimum 5.000 L/jam, dan UVC 18 W untuk membantu mengatasi air hijau. <a href="${oaseSet}">Spesifikasi FiltoClear Set 5000</a></li>
          <li><strong>Pipa suplai dan pancuran.</strong> Mulai dengan jalur pompa <strong>1½ inci</strong> dan <strong>4 pipa 1¼ inci nominal per baris</strong>. Pasang keempat mulut pipa pada elevasi yang sama untuk masing-masing baris. Muka air turun sekitar 25 cm per tingkat. Pada 3.000–4.000 L/jam, setiap pipa membawa kira-kira 750–1.000 L/jam jika alirannya merata. Uji debit dan percikan sebelum menetapkan elevasi lubang permanen.</li>
          <li><strong>Aerasi.</strong> Tempatkan batu aerasi di kolam utama untuk memberi suplai udara tanpa bergantung pada pancuran, khususnya pada malam hari, saat cuaca panas, atau saat aliran filter diperkecil. Jalankan sirkulasi filter secara kontinu saat kolam berisi ikan. <a href="${care}">Panduan filtrasi dan oksigenasi OATA</a></li>
        </ul>
      </section>

      <section>
        <h2>Uji kolam sebelum memasukkan ikan</h2>
        <ol>
          <li>Sediakan jalur limpasan cadangan dari setiap bak atas ke bak berikutnya jika deret pipa tersumbat. Buat limpasan hujan ke saluran buang dari bak utama dan akses pembuangan untuk membersihkan tiap bak.</li>
          <li>Letakkan ujung pipa suplai di atas muka air bak atas agar udara memutus sifon saat pompa mati. Tes saat pompa menyala dan mati. Pastikan air yang kembali tertampung di bak utama dan jalur limpasan cadangan mampu membawa debit saat pancuran tersumbat.</li>
          <li>Matangkan filter biologis sebelum memasukkan ikan. Tambahkan ikan bertahap setelah amonia dan nitrit terbaca nol, lalu uji air secara rutin. <a href="${care}">Panduan pengujian air dan memasukkan ikan dari OATA</a></li>
        </ol>
        <p>Untuk produksi ikan konsumsi sekaligus sayur, lihat <a href="/hydroponic/desain/akuaponik-nila/">contoh akuaponik nila dan sayuran</a>.</p>
      </section>
    </main>`});
}
