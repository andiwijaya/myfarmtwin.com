# MyFarmTwin Play · Desa hidup

Buka [panduan pemain](https://myfarmtwin.com/play/guide/) untuk langkah bergambar. Catatan ini mendampingi aset, sumber dan pemulihan versi 3.

## Aturan permainan

- Kebun baru mulai pukul 06.00 saat jeda. Dua dari 24 petak terpilih, dengan saldo 120 koin dan air 120 L. Dua benih selada dan 60 L menghasilkan enam selada dalam 18 jam. Jual langsung memberi 48 koin. Pesanan Bu Sari memberi 24 + 15 bonus. Jual tiga sisanya seharga 24 untuk memperoleh total 63. Setelah membeli rumah seharga 50, saldo 133 dan sisa hasil jual 13. Jarak minimal rumah ke kandang memakai tapak tingkat akhir dan batas 10 m.
- Kelompok bekerja pada daftar petak terpilih. Pratinjau kemajuan menghitung kebutuhan tanpa mengubah kebun. Jam berjalan 12 detik per jam permainan. Kalender dan [acara desa](../game/client/cozy-calendar.js) memakai tanggal simulasi. Satu acara mendapat sorotan saat beberapa acara bertepatan.
- Warung dan meja menerima satu antrean per fasilitas dan mereservasi slot keluaran. Lot mencatat jumlah, mutu, sumber dan nilai dalam satuan 1/3000 koin. Nilai jual keluaran mencakup biaya proses dan tambahan sekitar 18% dari nilai bahan. Pecahan terbawa ke transaksi berikutnya. Lihat [24 resep](../game/client/cozy-products.js) dan [simulasi 18 skenario](../tools/play-economy.mjs).
- [Simulasi desa](../game/client/cozy-village.js) memperbarui air dan energi per jam. Tanpa aliran, kemajuan modul berhenti. Angka permainan terpisah dari perhitungan desain publik.
- Web Audio menyintesis suara asli setelah interaksi. Efek, suasana, musik dan mute memakai preferensi lokal `myfarmtwin.sound.v1`. Foto JPEG dikecilkan di perangkat, maksimum 12 foto dengan 64.000 karakter per foto, di `myfarmtwin.local.album.v1`. Album terpisah dari ekspor dan tidak diunggah.

## Seni, asal aset dan lisensi

Satu satuan dunia mewakili satu meter. Pekerja pria setinggi 1,79 m menjadi pembanding pintu, gerobak dan palung. Warna tanah merah kecokelatan, rumput berlapis, genteng tanah liat, bambu madu, kayu gelap dan kain bergaris membedakan ruang produksi. Tanah basah lebih tua dan mengilap. Indikator angka dan teks tetap tersedia saat malam.

Lihat [katalog awal](COZY_WORLD_ASSET_CATALOG_V2.md), [manifest berisi hash dan batas ruang](../game/client/assets/models/world-manifest.json) dan [model tambahan](../tools/art/cozy-world-village.mjs). Ada 23 kelompok model dan 6 berkas LOD jauh. Paket desa memakai templat `desa_<id>` dengan ambang sekitar 24 m pada Auto. Tiga permintaan model dapat berjalan bersamaan. Model fasilitas yang belum dimiliki dimuat saat dibutuhkan. Tetesan, riak dan hewan kecil memakai instans geometri GLB. Penanda interaktif memakai sprite teks.

Geometri, material, tekstur parametrik, klip, suara dan tangkapan baru berasal dari proyek MyFarmTwin dan mengikuti hak cipta proyek. Tidak ada model atau rekaman pihak ketiga tambahan. Three.js memakai lisensi MIT. Ikon teks dan huruf memakai font di perangkat.

## Katalog objek tambahan

Biaya dalam koin. Lihat [katalog sumber](../game/client/cozy-catalog.js) untuk kategori, sudut, batas jumlah dan titik akses. Pemindahan mempertahankan ID serta isi bangunan.

| ID | Objek | Tapak (m) | Biaya atau syarat |
| --- | --- | --- | --- |
| `tank` | Tandon & katup | 2.4 × 2.4 | 36 |
| `catchment` | Penampung hujan | 3 × 2 | 27 |
| `composter` | Komposter | 1.6 × 1.5 | 22 |
| `warehouse` | Gudang tambahan | 4 × 3.5 | 42 |
| `silo` | Silo pakan | 2.2 × 2.2 | 30 |
| `ducks` | Kandang bebek | 4.5 × 4 | 60 |
| `hive` | Kotak lebah | 1.8 × 1.6 | 45 |
| `orchardBanana` | Pisang buah | 2.8 × 2.8 | 20 |
| `orchardMango` | Mangga | 3.5 × 3.5 | 28 |
| `orchardPapaya` | Pepaya | 2.5 × 2.5 | 19 |
| `orchardAvocado` | Alpukat | 3.5 × 3.5 | 30 |
| `orchardCitrus` | Jeruk | 2.9 × 2.9 | 23 |
| `orchardCoconut` | Kelapa buah | 3.6 × 3.6 | 30 |
| `warung` | Warung Bu Sari | 4.2 × 3.4 | 38 |
| `workbench` | Meja pengolahan | 2.4 × 1.6 | 32 |
| `greenhouse` | Rumah kaca | 4.8 × 4 | 65 |
| `hydro` | Rak hidroponik | 3.4 × 2.6 | 72 |
| `aqua` | Modul akuaponik | 4.5 × 3.4 | 96 |
| `solar` | Panel surya | 3.2 × 2 | 32 |
| `gazebo` | Saung wisata | 3.7 × 3.7 | 24 |
| `bench` | Bangku taman | 1.9 × 0.9 | 5 |
| `jasmine` | Pot melati | 0.8 × 0.8 | 4 • hadiah kebun pertama |
| `bamboo` | Pagar bambu | 2 × 0.25 | 2 |
| `lantern` | Lampion | 0.85 × 0.85 | 5 |
| `twins` | Lampion kembar | 2.1 × 0.9 | 0 • 3 pesanan Bu Sari |
| `light` | Lampu taman | 0.8 × 0.8 | 7 |
| `laundry` | Jemuran | 2.6 × 0.9 | 6 |
| `sign` | Papan nama | 1.8 × 0.7 | 5 |
| `barrow` | Gerobak dorong | 1.9 × 1.2 | 8 |
| `bike` | Sepeda | 2 × 0.85 | 10 |
| `motorbike` | Motor parkir | 2.3 × 1 | 14 |
| `bridge` | Jembatan kecil | 2.6 × 1.6 | 10 |
| `channel` | Saluran tradisional | 2 × 0.8 | 3 |
| `well` | Sumur batu | 1.9 × 1.9 | 9 |
| `scarecrow` | Orang-orangan sawah | 1.7 × 0.8 | 6 |
| `hay` | Bal jerami | 1.3 × 0.95 | 3 |
| `hamper` | Bakul rotan | 0.85 × 0.85 | 3 |
| `lotus` | Kolam teratai | 2.7 × 2.1 | 12 |

## Progres dan pemulihan

1. [Penyimpanan](../game/client/cozy-storage.js) mempertahankan kunci primer `myfarmtwin.cozy.save.v2`. Baca versi dari JSON. Jalur migrasi menerima Cozy V2, save lama V0–V6 dan layout P2. V3 menambah `irrigation` dan bagian opsional `village` untuk situs, antrean, daya, hubungan dan hadiah. Batas primer 8.000.000 byte, bergantung pada kuota browser.
2. V2 dibuka sebagai pratinjau. Sebelum perubahan pertama, byte asli wajib tersimpan di `myfarmtwin.cozy.before-upgrade.v3`. Backup bergulir berada di `myfarmtwin.cozy.backup.v2`. Pemeriksaan sumber dan revisi, Web Locks serta arsip melindungi dari tab usang dan kegagalan tulis. Primer native tetap otoritatif. Checkpoint mesin umum harus cocok dengan byte tersebut. Versi masa depan dibuka terlindungi.
3. Saat WebGL gagal, buka [pemulihan tanpa 3D](https://myfarmtwin.com/play/recovery/). Simpan cadangan lengkap dan salinan sebelum peningkatan jika ada. Periksa revisi, saldo, fasilitas dan antrean. Gunakan konfirmasi terpisah untuk impor atau pemulihan. Hindari menghapus data situs.
4. Periksa main dan deployment terbaru sebelum rilis darurat. Dari build tepercaya jalankan `node tools/prepare-cozy-rollback.mjs qa-artifacts/cozy-world/rollback-<id>/dist` di tujuan baru. Uji pembaca pada semua alias, ekspor dan integritas memakai data sintetis. Siapkan PR dari main terbaru yang mengganti tiga entry HTML dan tiga receipt game sesuai paket teruji, serta aset pembaca bila diperlukan. Pertahankan perubahan situs lain. Setelah perbaikan, uji rilis penuh dari checkout bersih. Jangan memasang penulis V2 untuk save baru.

## Uji rilis

Gunakan Node 24 dan dependensi terkunci. Jalankan langkah berikut sebelum pemeriksaan PR dan penerbitan.

```powershell
node tools/art/glb-prototype-build.mjs
node tools/art/cozy-world-build.mjs
node tools/art/cozy-world-validate.mjs --deterministic
node tools/art/cozy-world-khronos-validate.mjs
node tools/art/cozy-world-pose-validate.mjs
npm run build
npm run lint
npm run typecheck
npm test
node tools/play-economy.mjs
```

[Integritas](https://myfarmtwin.com/play/integrity/) membandingkan aset dengan receipt di origin yang sama. Untuk bukti independen jalankan `node tools/verify-play-release.mjs <origin> qa-artifacts/<laporan>.json dist HEAD` pada checkout kandidat. Bandingkan hash Git dengan preview serta produksi. Dua prefiks tanpa index, `/kolam-ikan/` dan `/tanam-di-tanah/`, dicatat sebagai 404 bawaan. Tiga tautan artikel dan desain dari beranda harus berstatus 200. Jalankan uji aktif hanya dengan kebun sintetis di origin khusus.
