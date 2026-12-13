// Authored once with Image Gen. Publication uses the checked-in renditions.
export const artUrl=(slug,width)=>`/hydroponic/art/${slug}-${width}-v1.webp`;
export function card(slug,alt='',eager=false) {
  return `<img src="${artUrl(slug,768)}" srcset="${artUrl(slug,384)} 384w, ${artUrl(slug,768)} 768w" sizes="(max-width:560px) 94vw, (max-width:960px) 46vw, 330px" width="768" height="576" loading="${eager?'eager':'lazy'}" decoding="async" alt="${alt}">`;
}
const illustrations={
  akar:['Akar selada menjulur dari pot jaring ke lapisan air di dasar kanal','Akar menyentuh lapisan larutan yang mengalir di dasar kanal.'],
  drum:['Potongan dua drum dengan endapan dan media biofilter','Drum pertama memisahkan padatan. Air kemudian melewati media di drum kedua. Lihat elevasi pipa pada gambar teknik.'],
  pancuran:['Dua baris pancuran dengan empat pipa di setiap tingkat','Empat pancuran dari bak atas jatuh ke bak tengah. Empat berikutnya mengalir ke bak utama.'],
  fase:['Tiga petak berisi stek, tunas muda dan tanaman singkong yang rimbun','Umur tanaman berbeda di tiap petak karena waktu tanamnya bergantian.'],
  teras:['Meteran dibentangkan di teras dekat rak hidroponik dan tandon','Ukur panjang dan lebar lantai yang bebas. Sisakan ruang untuk membuka tandon dan merawat tanaman.'],
  pompa:['Pompa di dalam tandon menyalurkan air ke ujung atas kanal melalui pipa tegak','Ukur selisih ketinggian antara permukaan air di tandon dan titik masuk ke kanal.'],
  rotasi:['Dua tanaman singkong tercabut di depan petak yang berbeda umur','Saat satu kelompok dipanen, kelompok berikutnya masih tumbuh. Catat bulan tanam tiap petak.']
};
export function illustration(slug){
  const [alt,note]=illustrations[slug];
  return `<figure class="field-note wide" data-illustration="${slug}"><img src="${artUrl(slug,1080)}" srcset="${artUrl(slug,576)} 576w, ${artUrl(slug,1080)} 1080w" sizes="(max-width:650px) 94vw, 540px" width="1080" height="720" loading="lazy" decoding="async" alt="${alt}"><figcaption><strong>Ilustrasi</strong>${note}</figcaption></figure>`;
}
