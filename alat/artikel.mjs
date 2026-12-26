// Isi panduan. Angka disalin dari sumber yang ditautkan di tiap halaman.
// Indeks Harga Properti Residensial, Bank Indonesia, SHPR Triwulan III 2026, Tabel 1-3
const TW = ['I 24', 'II 24', 'III 24', 'IV 24', 'I 25', 'II 25', 'III 25', 'IV 25', 'I 26', 'II 26', 'III 26']
const BDG = [.83, .89, 1.16, 1.25, 1.02, .91, .52, .47, .37, 1.05, .96], NAS = [1.89, 1.76, 1.46, 1.39, 1.07, .90, .84, .83, .62, .69, .58]
const TIPE = { Kecil: [114.56, 115.10, 116.20, 116.43, 116.70, 116.87, 117.31, 117.69, 117.69, 117.99, 118.42], Menengah: [110.28, 110.42, 111.18, 111.47, 111.62, 111.62, 111.62, 111.68, 111.70, 112.20, 112.54], Besar: [105.58, 105.58, 106.10, 106.10, 106.15, 106.15, 106.54, 106.54, 106.54, 107.67, 107.67] }
const ko = (n, d = 2) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d })

const grafikYoy = () => {
  const X = i => 56 + i * 66, Y = v => 300 - v * 130, g = a => a.map((v, i) => `${X(i)},${Y(v)}`).join(' ')
  return `<figure class="grafik"><h3>Harga rumah baru di Bandung kini naik lebih cepat dari gabungan 18 kota</h3><div class="gulir"><svg viewBox="0 0 860 350" role="img" aria-label="Pertumbuhan tahunan indeks harga rumah. Bandung 0,96 persen dan gabungan 18 kota 0,58 persen pada triwulan III 2026.">
  ${[0, .5, 1, 1.5, 2].map(v => `<line x1="56" x2="716" y1="${Y(v)}" y2="${Y(v)}" class="kisi-g"/><text x="46" y="${Y(v) + 5}" text-anchor="end">${ko(v, 1)}%</text>`).join('')}
  <polyline points="${g(NAS)}" class="gr-n" pathLength="1"/><polyline points="${g(BDG)}" class="gr-b" pathLength="1"/>
  <circle cx="${X(10)}" cy="${Y(.96)}" r="6" class="tk-b"/><circle cx="${X(10)}" cy="${Y(.58)}" r="5" class="tk-n"/>
  <text x="${X(10) + 14}" y="${Y(.96) + 1}" class="lb-b">Bandung</text><text x="${X(10) + 14}" y="${Y(.96) + 20}">${ko(.96)}%</text><text x="${X(10) + 14}" y="${Y(.58) + 8}" class="lb-n">Gabungan 18 kota</text><text x="${X(10) + 14}" y="${Y(.58) + 27}">${ko(.58)}%</text>
  ${TW.map((t, i) => `<text x="${X(i)}" y="328" text-anchor="middle">${t}</text>`).join('')}</svg></div>
  <figcaption>Pertumbuhan tahunan indeks harga properti residensial pasar primer, per triwulan. Sumber: <a href="https://www.bi.go.id/id/publikasi/laporan/Documents/SHPR_Tw_III_2026.pdf">Bank Indonesia, SHPR Triwulan III 2026</a>, Tabel 1 sampai 3.</figcaption></figure>`
}
const grafikTipe = () => `<figure class="grafik"><h3>Rumah kecil naik paling jauh sejak 2018</h3><div class="tiga-g">${Object.entries(TIPE).map(([n, a]) => { const X = i => 6 + i * 22, Y = v => 170 - (v - 100) * 7.4; return `<div><svg viewBox="0 0 270 190" role="img" aria-label="Rumah ${n.toLowerCase()}: dari ${ko(a[0])} menjadi ${ko(a[10])}"><line x1="6" x2="226" y1="${Y(100)}" y2="${Y(100)}" class="kisi-g"/><polygon points="6,170 ${a.map((v, i) => `${X(i)},${Y(v)}`).join(' ')} 226,170" class="isi-g"/><polyline points="${a.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" class="gr-b" pathLength="1"/><circle cx="226" cy="${Y(a[10])}" r="5" class="tk-b"/><text x="226" y="${Y(a[10]) - 14}" text-anchor="end" class="lb-b">${ko(a[10])}</text><text x="6" y="186">I 2024</text><text x="226" y="186" text-anchor="end">III 2026</text></svg><p>${n}</p></div>` }).join('')}</div><figcaption>Indeks per tipe di Bandung, 2018 sama dengan 100. Sumbu mulai dari 100. Sumber: Bank Indonesia, SHPR Triwulan III 2026.</figcaption></figure>`

export const artikel = [
  { id: 'biaya-beli-rumah-seken', judul: 'Berapa biaya di luar harga rumah seken?', ringkas: 'Pajak pembeli, pajak penjual, honor PPAT, dan balik nama, beserta siapa yang membayarnya.', foto: 'kunci', tgl: '2026-12-26', menit: 5, js: ['biaya'],
    isi: ({ biaya }) => `<p>Untuk rumah Rp1,5 miliar yang menjadi properti pertama Anda di Kota Bandung, siapkan sekitar Rp80 juta di luar harga. Hampir semuanya adalah satu pajak: BPHTB.</p>
${biaya(1500)}
<h2>Yang biasanya dibayar pembeli</h2>
<div class="gulir"><table><thead><tr><th>Biaya</th><th>Cara menghitung</th><th>Dasar</th></tr></thead><tbody>
<tr><td>BPHTB</td><td>5% dari harga, setelah dikurangi Rp80 juta untuk perolehan pertama di Kota Bandung</td><td><a href="https://perpajakan.ddtc.co.id/id/sumber-hukum/peraturan-daerah/perda-kota-bandung-1-tahun-2024">Perda Kota Bandung 1/2024</a></td></tr>
<tr><td>Honor PPAT</td><td>Paling banyak 1% sampai Rp500 juta, 0,75% sampai Rp1 miliar, 0,5% sampai Rp2,5 miliar, dan 0,25% di atasnya</td><td><a href="https://www.hukumonline.com/klinik/a/ini-biaya-yang-harus-dibayar-pembeli-tanah-lt4b97359bae457/">Permen ATR/BPN 33/2021</a></td></tr>
<tr><td>Balik nama</td><td>Nilai tanah dibagi 1.000, ditambah Rp50.000</td><td><a href="https://apis.atrbpn.go.id/Layanan/Peralihan/JualBeli">PP 128/2015</a></td></tr>
<tr><td>Cek sertifikat</td><td>Rp50.000 per sertifikat</td><td>PP 128/2015</td></tr></tbody></table></div>
<p>Pembagian honor PPAT dan biaya cek sertifikat tidak diatur, jadi bisa dinegosiasikan. Tulis kesepakatannya.</p>
<h2>Yang dibayar penjual</h2>
<p>Penjual membayar PPh final 2,5% dari nilai pengalihan, dan harus lunas sebelum akta ditandatangani (<a href="https://peraturan.go.id/files/pp34-2016bt.pdf">PP 34/2016</a>). Bila memakai agen, ada komisi 2% sampai 5% dari nilai transaksi. Siapa yang membayarnya mengikuti perjanjian (<a href="https://peraturan.bpk.go.id/Details/332960/permendag-no-33-tahun-2025">Permendag 33/2025</a>).</p>
<h2>Tiga hal yang sering keliru</h2>
<ul><li>Potongan Rp80 juta hanya untuk perolehan pertama. Untuk properti kedua di kota yang sama, BPHTB dihitung dari harga penuh.</li><li>Kota Baru Parahyangan ada di Kabupaten Bandung Barat, jadi aturan pajak daerahnya berbeda dari Kota Bandung.</li><li>Nilai tanah untuk balik nama memakai zona nilai tanah BPN, yang belum tentu sama dengan harga jual.</li></ul>
<p class="kecil">Tarif honor PPAT dan PNBP dibaca dari ringkasan, bukan teks resminya. Perda 1/2024 sudah diubah oleh Perda 2/2025, dan teks perubahan itu belum kami periksa. Pastikan ke PPAT dan Bapenda sebelum membayar.</p>` },
  { id: 'harga-rumah-bandung', judul: 'Harga rumah Bandung naik pelan, dan itu kabar baik', ringkas: 'Sebelas triwulan data Bank Indonesia, dan artinya saat Anda menawar.', foto: 'buahbatu-kota', tgl: '2026-12-26', menit: 3,
    isi: () => `<p>Harga rumah baru di Bandung naik 0,96% dalam setahun sampai triwulan III 2026. Pembeli punya waktu untuk membandingkan, dan tidak perlu terburu-buru karena takut harga melonjak.</p>
${grafikYoy()}
<p>Sepanjang 2024 Bandung tertinggal dari gabungan 18 kota. Posisinya berbalik pada pertengahan 2026, saat harga di Bandung naik 0,70% hanya dalam satu triwulan.</p>
${grafikTipe()}
<h2>Artinya untuk Anda</h2>
<ul><li><b>Pembeli rumah besar</b> punya ruang menawar paling lebar. Indeksnya nyaris diam selama dua tahun, lalu naik sekitar 1% pada triwulan II 2026.</li><li><b>Pembeli rumah kecil</b> menghadapi permintaan yang lebih kuat. Siapkan berkas KPR sebelum survei.</li><li><b>Penjual</b> sebaiknya memasang harga dekat harga pasar sejak awal. Kenaikan pasar tidak akan menutup harga yang terlalu tinggi.</li></ul>
<p class="kecil">Data ini berasal dari survei pengembang, jadi menggambarkan rumah baru. Kami tidak menemukan indeks resmi untuk rumah seken di Bandung, dan angkanya tidak dirinci per kawasan. Saran di atas adalah pendapat kami, bukan nasihat investasi.</p>` },
  { id: 'cek-sertifikat', judul: 'Cek sertifikat sebelum membayar tanda jadi', ringkas: 'Urutan pemeriksaan dari ponsel sampai kantor pertanahan, dan batas masing-masing.', foto: 'dago-udara', tgl: '2026-12-26', menit: 4, js: ['jual'],
    isi: () => `<p>Jangan membayar tanda jadi sebelum tiga hal cocok: nama di sertifikat, letak bidang tanah, dan kondisi bangunannya. Dua yang pertama bisa Anda mulai dari ponsel.</p>
<h2>Mulai dari ponsel</h2>
<p>Untuk sertifikat elektronik, pindai kode QR lewat aplikasi Sentuh Tanahku dari Kementerian ATR/BPN. Kode itu <a href="https://kab-bantul.atrbpn.go.id/berita/begini-cara-cek-keaslian-sertifikat-tanah-elektronik-simak-yuk">hanya bisa diverifikasi di aplikasi ini</a>, bukan lewat pemindai QR biasa.</p>
<p>Lalu buka peta <a href="https://bhumi.atrbpn.go.id">BHUMI</a> dan cari bidang tanahnya. Peta ini menunjukkan letak dan bentuk bidang. Ia bukan alat uji keaslian.</p>
<h2>Lanjut ke kantor pertanahan</h2>
<p>Pemeriksaan resmi dilakukan di kantor pertanahan, biasanya lewat PPAT, dengan biaya Rp50.000 per sertifikat. Lakukan ini walaupun hasil pindai di ponsel sudah cocok.</p>
<h2>Bawa daftar ini saat survei</h2>
<ul class="centang" data-centang="cek">${['Nama di sertifikat sama dengan KTP penjual', 'Pasangan penjual setuju dan akan hadir saat akta', 'Luas dan bentuk tanah cocok dengan keadaan di lapangan', 'Izin bangunan sesuai jumlah lantai yang berdiri', 'PBB lima tahun terakhir lunas', 'Untuk HGB: sisa masa berlaku dan biaya perpanjangan', 'Untuk Dago dan Setiabudi: zona Kawasan Bandung Utara', 'Untuk Braga: status cagar budaya'].map((t, i) => `<li><label><input type="checkbox" value="${i}"><span>${t}</span></label></li>`).join('')}</ul>
<h2>Setelah akta ditandatangani</h2>
<p>Layanan peralihan hak karena jual beli tercatat <a href="https://apis.atrbpn.go.id/Layanan/Peralihan/JualBeli">lima hari kerja</a> setelah berkas lengkap. Kenyataannya bisa berbeda di tiap kantor, jadi mintalah tanda terima berkas.</p>
<p>Sertifikat lama berbentuk buku <a href="https://www.myhomemagz.com/atrbpn-sertipikat-tanah-lama-tetap-berlaku/">tetap berlaku</a>. Abaikan orang yang menawarkan penggantian berbayar lewat pesan.</p>` },
]
