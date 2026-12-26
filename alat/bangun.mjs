// Menyusun semua halaman HTML dari alat/data.mjs.  Jalankan: node alat/bangun.mjs
// Hasilnya HTML biasa, jadi situs tetap bisa ditayangkan tanpa proses build di server.
import fs from 'node:fs'
import { situs, warna as W, kawasan, properti, agen, fotoLain } from './data.mjs'
import { artikel } from './artikel.mjs'

const O = new URL('../', import.meta.url)
const ukuran = JSON.parse(fs.readFileSync(new URL('foto/ukuran.json', O)))
const arah = JSON.parse(fs.readFileSync(new URL('data/arah.json', O)))
const peta = JSON.parse(fs.readFileSync(new URL('data/peta/utama.json', O)))
const K = Object.fromEntries(kawasan.map(k => [k.id, k])), A = Object.fromEntries(agen.map(a => [a.id, a]))
const aktif = properti.filter(p => p.status !== 'Terjual')
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const tgl = s => { const [y, m, d] = s.split('-'); return `${+d} ${BULAN[m - 1]} ${y}` }
const rb = n => n.toLocaleString('id-ID')
const harga = p => p.harga >= 1000 ? `Rp${(p.harga / 1000).toLocaleString('id-ID')} miliar` : `Rp${rb(p.harga)} juta`
const hargaL = p => harga(p) + (p.tr === 'sewa' ? ' per tahun' : '')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const wa = t => `https://wa.me/${situs.wa}?text=${encodeURIComponent(t)}`
const isi = v => v ?? 'Belum diisi'

const img = (R, n, alt, { s = '100vw', cepat, kelas = '' } = {}) => {
  const [w, h] = ukuran[n], bw = Math.min(w, h > w ? 1300 : 1800), kw = h > w ? 620 : 820
  return `<img src="${R}foto/${n}-k.webp" srcset="${R}foto/${n}-k.webp ${kw}w, ${R}foto/${n}.webp ${bw}w" sizes="${s}" width="${bw}" height="${Math.round(bw * h / w)}" alt="${esc(alt)}"${kelas ? ` class="${kelas}"` : ''}${cepat ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`
}
const potong = (R, n, alt, x = '') => `<img src="${R}foto/${n}.webp" width="${ukuran[n][0]}" height="${ukuran[n][1]}" alt="${esc(alt)}" ${x} decoding="async">`
// sketsa berarsir dari foto yang sama (alat/sketsa.py), menempel tepat di atas fotonya
const sketsa = (R, kode, x = 'loading="lazy"') => { const [w, h] = ukuran['potong-' + kode]; return `<img class="sketsa" src="${R}foto/sketsa-${kode}.webp" width="${w}" height="${h}" alt="" aria-hidden="true" ${x} decoding="async">` }
// alas berbentuk siluet rumah di belakang sketsa, supaya garisnya terbaca di atas peta
const alas = (R, kode) => { const [w, h] = ukuran['potong-' + kode]; return `<i class="alas" style="aspect-ratio:${w}/${h};-webkit-mask-image:url(${R}foto/potong-${kode}.webp);mask-image:url(${R}foto/potong-${kode}.webp)"></i>` }
const panah = '<svg class="panah" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4M5 11l7-7 7 7"/></svg>'

const MENU = [['properti.html', 'Properti'], ['kawasan.html', 'Kawasan'], ['agen.html', 'Agen'], ['simulasi.html', 'Hitung biaya'], ['panduan.html', 'Panduan']]
// Jejak halaman (breadcrumb): [alamat, nama] dari beranda sampai halaman ini. Halaman anak mengirim `jejak`-nya sendiri.
const NAMA = Object.fromEntries([...MENU, ['jual.html', 'Titip jual'], ['tentang.html', 'Tentang kantor'], ['kontak.html', 'Kontak'], ['privasi.html', 'Privasi'], ['404.html', 'Halaman tidak ditemukan']])
const jejakHtml = (R, J) => `<nav class="jejak" aria-label="Jejak halaman"><ol>${J.map(([u, t], i) => `<li>${i === J.length - 1 ? `<span aria-current="page">${t}</span>` : `<a href="${R}${u}">${t}</a>`}</li>`).join('')}</ol></nav>`
const jejakSkema = J => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: J.map(([u, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: situs.url + u.replace('&amp;', '&') })) })
const halaman = ({ file, jejak, judul, desk, badan, kelas = '', js = [], warna = W.bidang, gambar = 'dago-udara', skema }) => {
  const R = file.includes('/') || file === '404.html' ? (file === '404.html' ? '' : '../') : ''
  const J = file === 'index.html' ? null : [['index.html', 'Beranda'], ...(jejak || []), ...(jejak ? [] : [[file, NAMA[file]]])]
  const kini = MENU.find(([u]) => u === file || file.startsWith(u.replace('.html', '/')))?.[0]
  const h = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
${file === '404.html' ? `<script>(p => document.write('<base href="' + (location.pathname.startsWith(p) ? p : '/') + '">'))(${JSON.stringify(new URL(situs.url).pathname)})</script>\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(judul)}</title>
<meta name="description" content="${esc(desk)}">
<meta name="robots" content="noindex" data-contoh>
<meta name="theme-color" content="${warna}">
<meta property="og:title" content="${esc(judul)}">
<meta property="og:description" content="${esc(desk)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${situs.url}foto/${gambar}.webp">
<link rel="icon" href="${R}foto/ikon.svg?v=${(W.tinta + W.marka + K.dago.warna).replaceAll('#', '')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Overpass:wght@400..900&display=swap">
<link rel="stylesheet" href="${R}css/warna.css">
<link rel="stylesheet" href="${R}css/ruas.css">
<script>document.documentElement.classList.add('js')</script>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.min.js","gsap":"https://cdn.jsdelivr.net/npm/gsap@3.15.1/index.js","gsap/ScrollTrigger":"https://cdn.jsdelivr.net/npm/gsap@3.15.1/ScrollTrigger.js","lenis":"https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.mjs"}}</script>
${[skema, J && file !== '404.html' && jejakSkema(J)].filter(Boolean).map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>\n`).join('')}</head>
<body class="${kelas}" data-akar="${R}" style="--w:${warna}">
<a class="lompat" href="#isi">Langsung ke isi</a>
<header class="kepala">
  <a class="logo" href="${R}index.html" aria-label="${situs.lengkap}, beranda">${situs.nama}</a>
  <nav class="menu" id="menu" aria-label="Utama">
    ${MENU.map(([u, t]) => `<a href="${R}${u}"${u === kini ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ')}
  </nav>
  <a class="tombol tombol-kepala" href="${R}jual.html"${file === 'jual.html' ? ' aria-current="page"' : ''}>Titip jual</a>
  <button class="buka-menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
</header>
<main id="isi">
${J ? jejakHtml(R, J) : ''}
${badan(R)}
</main>
${kaki(R)}
<script type="module" src="${R}js/umum.js"></script>
${js.map(j => `<script type="module" src="${R}js/${j}.js"></script>`).join('\n')}
</body>
</html>
`
  fs.mkdirSync(new URL('./' + file.replace(/[^/]*$/, ''), O), { recursive: true })
  fs.writeFileSync(new URL('./' + file, O), h)
  dibuat.push(file)
}
const dibuat = []

const kaki = R => `<footer class="kaki">
  <div class="barisan" aria-hidden="true">${[['rs-108', .64], ['rs-104', .92], ['rs-107', 1.28], ['rs-101', .72], ['rs-102', 1.02], ['rs-112', .86], ['rs-105', .9]].map(([k, t]) => sketsa(R, k, `style="--t:${t}" loading="lazy"`)).join('')}</div>
  <div class="rambu-besar">
    <p class="rambu-judul">Dari kantor kami di Braga</p>
    <ul>
      ${kawasan.map(k => { const a = peta.titik.braga, b = peta.titik[k.id], d = Math.round(Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI); return `<li><a href="${R}kawasan/${k.id}.html" style="--w:${k.warna}"><span class="ke" style="--d:${k.id === 'braga' ? 180 : d}deg">${panah}</span><span>${k.nama}</span><span class="km">${k.km ? k.km.toLocaleString('id-ID') + ' km' : 'di sini'}</span></a></li>` }).join('\n      ')}
    </ul>
  </div>
  <div class="kaki-isi">
    <div><p class="logo">${situs.nama}</p><p>${situs.badan}<br>${situs.alamat}<br>Buka setiap hari, ${situs.jam[0]}.00 sampai ${situs.jam[1]}.00</p></div>
    <nav aria-label="Halaman lain"><a href="${R}jual.html">Titip jual atau sewa</a><a href="${R}tentang.html">Tentang kantor</a><a href="${R}kontak.html">Kontak</a><a href="${R}privasi.html">Privasi</a></nav>
    <div><p><a href="${wa('Halo Ruas, saya ingin bertanya tentang properti.')}">WhatsApp ${situs.telepon}</a><br><a href="mailto:${situs.email}">${situs.email}</a></p><p class="izin">${situs.izin}<br>${situs.standar}</p></div>
  </div>
  <p class="kredit">Contoh template. Listing, agen, harga, dan nomor izin tidak nyata. Peta © kontributor <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, ketinggian dari Terrain Tiles. Foto dari <a href="https://www.pexels.com/license/">Pexels</a>.</p>
</footer>`

const kartu = (R, p, s = '(min-width:900px) 33vw, 92vw') => {
  const k = K[p.kw], n = p.kode.toLowerCase()
  return `<article class="kartu" data-id="${p.id}" style="--w:${k.warna}">
  <div class="geser" data-geser tabindex="-1">${p.foto.map((f, i) => `<figure>${img(R, `${n}-${i + 1}`, `${f.ruang}, ${p.judul}`, { s })}<figcaption>${f.ruang}</figcaption></figure>`).join('')}</div>
  <button class="simpan" type="button" data-simpan="${p.id}" aria-pressed="false" aria-label="Simpan ${esc(p.judul)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button>
  <div class="kartu-isi">
    <p class="kartu-harga">${harga(p)}${p.tr === 'sewa' ? '<small> per tahun</small>' : ''}</p>
    <h3><a href="${R}properti/${p.id}.html">${p.judul}</a></h3>
    <p class="fakta">${[p.lt && `Tanah ${p.lt} m²`, `Bangunan ${p.lb} m²`, `${p.kt} kamar`, p.sertifikat].filter(Boolean).join(', ')}</p>
    <p class="kaw"><i></i>${k.pendek || k.nama}<span>${p.status === 'Tersedia' ? (p.tr === 'jual' ? 'Dijual' : 'Disewakan') : p.status}, diperbarui ${tgl(p.baru).replace(/ \d{4}$/, '')}</span></p>
  </div>
</article>`
}
const opsi = (l, s) => l.map(([v, t]) => `<option value="${v}"${v === s ? ' selected' : ''}>${t}</option>`).join('')
const HARGA_J = [['', 'berapa pun'], ['2000', 'Rp2 miliar'], ['4000', 'Rp4 miliar'], ['7000', 'Rp7 miliar'], ['10000', 'Rp10 miliar']]
const cariKalimat = R => `<form class="cari" action="${R}properti.html" data-cari>
  <label><span>Saya mau</span><select name="tr">${opsi([['jual', 'membeli'], ['sewa', 'menyewa']])}</select></label>
  <label><span>di</span><select name="kw">${opsi([['', 'semua kawasan'], ...kawasan.map(k => [k.id, k.nama])])}</select></label>
  <label><span>sampai</span><select name="maks">${opsi(HARGA_J)}</select></label>
  <button class="tombol">Lihat <b data-jumlah>${aktif.filter(p => p.tr === 'jual').length}</b> properti</button>
</form>`

const formJual = R => `<form class="form" data-wa="Halo Ruas, saya ingin menitipkan properti.">
  <label>Kawasan atau alamat<input name="Lokasi" required autocomplete="street-address" placeholder="Misalnya Jalan Cisitu, Dago"></label>
  <label>Jenis properti<select name="Jenis"><option>Rumah</option><option>Apartemen</option><option>Ruko atau rumah kantor</option><option>Tanah</option></select></label>
  <fieldset><legend>Rencana</legend><div class="pilah"><label><input type="radio" name="Rencana" value="Jual" checked><span>Jual</span></label><label><input type="radio" name="Rencana" value="Sewakan"><span>Sewakan</span></label></div></fieldset>
  <button class="tombol">Kirim lewat WhatsApp</button>
  <p class="kecil">Situs tidak menyimpan isian ini. WhatsApp terbuka dengan pesan yang sudah terisi.</p>
</form>`

const biaya = (awal = 2350, luar = '') => `<div class="biaya" data-biaya data-harga="${awal}">
  <div class="biaya-atur">
    <label class="gelincir">Harga rumah <output data-o="harga"></output><input type="range" name="harga" min="500" max="10000" step="50" value="${awal}"></label>
    <label class="gelincir">Komisi agen <output data-o="komisi"></output><input type="range" name="komisi" min="2" max="5" step="0.5" value="3"></label>
    <label class="saklar"><input type="checkbox" name="pertama" checked><span>Ini properti pertama saya di Kota Bandung</span></label>
  </div>
  <div class="jalan-uang" data-jalan></div>
  <p class="kecil">Perkiraan, bukan penetapan pajak. Nilai tanah diandaikan 60% dari harga. Komisi mengikuti perjanjian tertulis, di sini dianggap ditanggung penjual. Lebar jalur keluar diperbesar 4 kali supaya terlihat. Pastikan ke PPAT dan Bapenda. ${luar}<a href="{R}panduan/biaya-beli-rumah-seken.html">Dari mana angkanya</a></p>
</div>`

const potret = (R, a, x = '') => potong(R, 'agen-' + a.id, `Foto ${a.nama}`, x || 'loading="lazy"')
const milik = a => aktif.filter(p => p.agen === a.id)

// ---------------------------------------------------------------- beranda
halaman({
  file: 'index.html', judul: 'Ruas Properti: rumah dan ruko di lima kawasan Bandung', kelas: 'beranda', js: ['cerita', 'biaya'],
  desk: 'Kantor agen properti di Bandung. Telusuri Braga, Buah Batu, Dago, Setiabudi, dan Kota Baru Parahyangan lewat peta, lalu temui agen yang hafal jalannya.',
  badan: R => `<section class="cerita" id="cerita" aria-label="Cari properti lewat peta Bandung">
  <div class="panggung">
    <div class="peta" id="peta"></div>
    <div class="pembuka">
      <h1><span>Pilih jalannya dulu,</span> <span>baru rumahnya.</span></h1>
      ${cariKalimat(R)}
    </div>
    <div class="berdiri" aria-label="Properti di peta">
      ${kawasan.map(k => { const p = aktif.find(p => p.kw === k.id && p.potong) || aktif.find(p => p.kw === k.id); return `<a class="rumah" data-kw="${k.id}" data-x="${p.pos[0]}" data-y="${p.pos[1]}" href="${R}properti/${p.id}.html" style="--w:${k.warna}">${alas(R, p.kode.toLowerCase())}${potong(R, 'potong-' + p.kode.toLowerCase(), '')}${sketsa(R, p.kode.toLowerCase(), '')}<span class="plang"><b>${harga(p)}${p.tr === 'sewa' ? ' per tahun' : ''}</b><span>${p.judul}</span></span></a>` }).join('\n      ')}
    </div>
    ${kawasan.map((k, i) => { const n = aktif.filter(p => p.kw === k.id).length; return `<article class="henti" data-kw="${k.id}" id="henti-${k.id}" style="--w:${k.warna};--g:${k.gelap}">
      <div class="henti-teks">
        <h2>${k.nama}</h2>
        <p>${k.ringkas}</p>
        <dl><div><dt>Ketinggian</dt><dd>${k.mdpl} mdpl</dd></div><div><dt>${i ? 'Dari kantor kami' : 'Kantor kami'}</dt><dd>${i ? k.km.toLocaleString('id-ID') + ' km' : 'ada di sini'}</dd></div></dl>
        <a class="tombol" href="${R}kawasan/${k.id}.html">Lihat ${n} properti</a>
      </div>
      <figure class="henti-foto">${img(R, k.foto[0], fotoLain[k.foto[0]][1], { s: '(min-width:900px) 24vw, 40vw' })}</figure>
    </article>` }).join('\n    ')}
    <nav class="trayek" aria-label="Lompat ke kawasan">
      ${kawasan.map(k => `<a href="#henti-${k.id}" data-ke="${k.id}" style="--w:${k.warna}"><i></i><span>${k.pendek || k.nama}</span></a>`).join('')}
      <a class="lewati" href="#terbaru">Lewati peta</a>
    </nav>
  </div>
</section>

<section class="blok" id="terbaru">
  <div class="kepala-blok"><h2>Baru masuk bulan ini</h2><p>Geser di atas foto untuk berpindah ruang.</p></div>
  <div class="kisi kisi-beranda">
    ${[...aktif].sort((a, b) => b.baru.localeCompare(a.baru)).slice(0, 7).map((p, i) => kartu(R, p, i ? undefined : '(min-width:900px) 60vw, 92vw')).join('\n    ')}
    <a class="semua" href="${R}properti.html">${sketsa(R, 'rs-108')}<span>Semua ${aktif.length} properti</span>${panah}</a>
  </div>
</section>

<section class="blok tim" id="tim">
  <div class="kepala-blok"><h2>Tiap kawasan dipegang orang yang hafal jalannya</h2><p>Makin tinggi kawasannya di atas permukaan laut, makin tinggi dan terang baloknya.</p></div>
  <div class="balok">
    ${[...agen].sort((a, b) => (a.id === 'fajar') - (b.id === 'fajar') || K[a.kw].mdpl - K[b.kw].mdpl).map(a => { const k = a.id === 'fajar' ? K.braga : K[a.kw]; return `<a href="${R}agen/${a.id}.html" style="--w:${a.id === 'fajar' ? W.tinta : k.warna};--t:${k.mdpl - 640}">
      ${potret(R, a)}
      <span class="tiang"><b>${a.nama}</b><span>${a.id === 'fajar' ? 'Sewa, semua kawasan' : k.pendek || k.nama}</span><em>${a.id === 'fajar' ? milik(a).length + ' rumah disewakan' : k.mdpl + ' mdpl'}</em></span></a>` }).join('\n    ')}
  </div>
</section>

<section class="blok uang" id="biaya">
  <div class="kepala-blok"><h2>Harga rumah bukan angka terakhir</h2><p>Ikuti uangnya dari pembeli sampai penjual. Tiap jalur keluar adalah biaya yang perlu disiapkan.</p></div>
  ${biaya().replaceAll('{R}', R)}
</section>

<section class="blok titip" id="titip">
  ${img(R, 'kunci-lebar', fotoLain['kunci-lebar'][1], { s: '100vw', kelas: 'titip-foto' })}
  <div class="titip-isi"><h2>Punya rumah yang ingin dijual?</h2><p>Agen kawasan Anda datang, memotret, memeriksa berkas, lalu menyarankan harga. Anda membayar komisi hanya setelah transaksi selesai.</p>${formJual(R)}</div>
</section>

<section class="blok baca">
  <div class="kepala-blok"><h2>Baca dulu sebelum menawar</h2></div>
  <div class="baca-daftar">${artikel.map(a => `<a href="${R}panduan/${a.id}.html">${img(R, a.foto, '', { s: '(min-width:900px) 40vw, 92vw' })}<h3>${a.judul}</h3><p>${a.ringkas}</p></a>`).join('')}</div>
</section>`,
})

// ---------------------------------------------------------------- daftar properti
halaman({
  file: 'properti.html', judul: 'Properti dijual dan disewakan di Bandung | Ruas', kelas: 'h-cari', js: ['cari'],
  desk: `${aktif.length} properti di lima kawasan Bandung. Saring menurut kawasan, harga, kamar, sertifikat, dan jenis.`,
  badan: R => `<h1 class="tersembunyi">Cari properti</h1>
<form class="saring" data-saring>
  <div class="pilah"><label><input type="radio" name="tr" value="jual" checked><span>Dijual</span></label><label><input type="radio" name="tr" value="sewa"><span>Disewakan</span></label></div>
  <label><span>Kawasan</span><select name="kw">${opsi([['', 'Semua'], ...kawasan.map(k => [k.id, k.nama])])}</select></label>
  <label><span>Harga sampai</span><select name="maks">${opsi([['', 'Berapa pun'], ...HARGA_J.slice(1)])}</select></label>
  <label><span>Kamar</span><select name="kt">${opsi([['', 'Berapa pun'], ['2', '2 atau lebih'], ['3', '3 atau lebih'], ['4', '4 atau lebih']])}</select></label>
  <details><summary>Saringan lain</summary><div class="lain">
    <label><span>Jenis</span><select name="jenis">${opsi([['', 'Semua'], ['Rumah', 'Rumah'], ['Apartemen', 'Apartemen'], ['Ruko', 'Ruko']])}</select></label>
    <label><span>Sertifikat</span><select name="srt">${opsi([['', 'Semua'], ['SHM', 'SHM'], ['HGB', 'HGB'], ['SHMSRS', 'SHMSRS']])}</select></label>
    <label><span>Lebar jalan</span><select name="lebar">${opsi([['', 'Berapa pun'], ['6', '6 m atau lebih'], ['8', '8 m atau lebih']])}</select></label>
    <label class="saklar"><input type="checkbox" name="kpr" value="1"><span>Bisa KPR</span></label>
    <label class="saklar"><input type="checkbox" name="simpan" value="1"><span>Hanya yang saya simpan</span></label>
  </div></details>
</form>
<div class="hasil">
  <section class="hasil-daftar" aria-label="Hasil pencarian">
    <div class="hasil-kepala"><p role="status" aria-live="polite" data-status></p><label>Urutkan <select name="urut" form="x" data-urut>${opsi([['baru', 'Terbaru'], ['murah', 'Termurah'], ['mahal', 'Termahal'], ['luas', 'Bangunan terluas']])}</select></label></div>
    <div class="kisi kisi-dua" data-daftar>${properti.map(p => kartu(R, p, '(min-width:900px) 28vw, 92vw')).join('\n')}</div>
    <div class="kosong" hidden><h2>Belum ada yang cocok</h2><p>Longgarkan harga atau kawasan. Atau tuliskan kebutuhan Anda, kami kabari bila ada yang masuk.</p><a class="tombol" href="${wa('Halo Ruas, saya mencari properti yang belum ada di situs. Kebutuhan saya: ')}">Titip pencarian</a></div>
  </section>
  <aside class="hasil-peta" aria-label="Peta hasil"><div class="peta" id="peta"></div><div class="titik" data-titik></div><p class="catatan-peta">Titik ditaruh di simpang terdekat, bukan di alamat persis.</p></aside>
  <div class="bar-peta"><button class="tombol ganti-peta" type="button" aria-pressed="false">Lihat peta</button></div>
</div>`,
})

// ---------------------------------------------------------------- detail properti
for (const p of properti) {
  const k = K[p.kw], a = A[p.agen], n = p.kode.toLowerCase(), jual = p.tr === 'jual', dijual = p.status !== 'Terjual'
  const pesan = `Halo ${a.nama.split(' ')[0]}, saya tertarik dengan ${p.judul} (${p.kode}).`
  const baris = l => l.map(([t, v]) => `<div><dt>${t}</dt><dd>${isi(v)}</dd></div>`).join('')
  const mirip = aktif.filter(q => q.id !== p.id && q.tr === p.tr).sort((x, y) => (y.kw === p.kw) - (x.kw === p.kw) || Math.abs(x.harga - p.harga) - Math.abs(y.harga - p.harga)).slice(0, 3)
  halaman({
    file: `properti/${p.id}.html`, jejak: [['properti.html', 'Properti'], [`properti.html?kw=${k.id}${jual ? '' : '&amp;tr=sewa'}`, k.pendek || k.nama], [`properti/${p.id}.html`, p.judul]], judul: `${p.judul}, ${hargaL(p)} | Ruas`, warna: k.warna, kelas: 'h-detail', js: ['detail', ...(jual && dijual ? ['biaya'] : [])], gambar: n + '-1',
    desk: `${p.jenis} ${jual ? 'dijual' : 'disewakan'} di ${p.jalan}, ${k.nama}. ${p.lt ? `Tanah ${p.lt} m², ` : ''}bangunan ${p.lb} m², ${p.kt} kamar tidur, ${p.sertifikat}.`,
    skema: { '@context': 'https://schema.org', '@type': 'RealEstateListing', name: p.judul, datePosted: p.baru, url: `${situs.url}properti/${p.id}.html`, image: `${situs.url}foto/${n}-1.webp`, offers: { '@type': 'Offer', price: p.harga * 1e6, priceCurrency: 'IDR' } },
    badan: R => `<section class="galeri" aria-label="Foto ${esc(p.judul)}">
  <div class="film" data-film tabindex="0">${p.foto.map((f, i) => { const u = ukuran[`${n}-${i + 1}`]; return `<figure style="--r:${(u[0] / u[1]).toFixed(3)}">${img(R, `${n}-${i + 1}`, `${f.ruang}, ${p.judul}`, { s: u[0] > u[1] ? '90vw' : '50vw', cepat: !i })}<figcaption>${f.ruang}</figcaption></figure>` }).join('')}</div>
  ${p.foto.length > 1 ? `<div class="ruang" role="group" aria-label="Pilih ruang">${p.foto.map((f, i) => `<button type="button" data-ke="${i}"${i ? '' : ' aria-current="true"'}>${f.ruang}</button>`).join('')}</div>` : ''}
</section>
<div class="detail">
  <div class="detail-utama">
    <h1>${p.judul}</h1>
    <p class="alamat"><a href="${R}kawasan/${k.id}.html">${k.nama}</a>, sekitar ${p.jalan}</p>
    <p class="uraian">${p.uraian}</p>
    <div class="jujur"><h2>Yang perlu Anda tahu</h2><p>${p.catatan}</p></div>
    <h2>Data lengkap</h2>
    <div class="tabel-tiga">
      <section><h3>Bangunan</h3><dl>${baris([['Luas tanah', p.lt ? p.lt + ' m²' : 'Tidak berlaku'], ['Luas bangunan', p.lb + ' m²'], ['Kamar tidur', p.kt], ['Kamar mandi', p.km], ['Lantai', p.lantai], ['Selesai dibangun', p.tahun], ['Perabot', p.perabot]])}</dl></section>
      <section><h3>Utilitas dan akses</h3><dl>${baris([['Listrik', rb(p.listrik) + ' VA'], ['Air', p.air], ['Lebar jalan', p.lebar ? p.lebar + ' m' : 'Tidak berlaku'], ['Parkir', p.carport + ' mobil'], ['Hadap', p.hadap], ['Riwayat genangan', p.genang]])}</dl></section>
      <section><h3>Legalitas</h3><dl>${baris([['Sertifikat', p.sertifikat], ['Izin bangunan', p.izin], ['Bisa KPR', p.kpr ? 'Ya' : 'Tidak'], ['Kode', p.kode], ['Diperbarui', tgl(p.baru)]])}</dl></section>
    </div>
  </div>
  <aside class="tawar">
    <p class="tawar-harga">${harga(p)}</p>
    <p class="tawar-ket">${!dijual ? 'Terjual. Ini harga penawaran terakhir.' : jual ? `Sekitar Rp${rb(Math.round(p.harga / (p.lt || p.lb) * 10) / 10)} juta per m² ${p.lt ? 'tanah' : 'bangunan'}, bisa dinegosiasikan` : 'Per tahun, minimal satu tahun'}</p>
    ${p.status === 'Dalam proses' ? '<p class="status">Sedang ada penawaran. Anda masih bisa masuk daftar tunggu.</p>' : ''}
    <a class="tawar-agen" href="${R}agen/${a.id}.html"><span class="muka">${potret(R, a)}</span><span><b>${a.nama}</b><span>${a.peran}</span></span></a>
    ${dijual ? `<form class="form" data-wa="${esc(pesan)}"><label>Tanggal kunjungan<input type="date" name="Tanggal" required data-hari-ini></label><fieldset><legend>Waktu</legend><div class="pilah">${['Pagi', 'Siang', 'Sore'].map((t, i) => `<label><input type="radio" name="Waktu" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset><button class="tombol">Atur kunjungan</button></form>` : `<a class="tombol" href="${R}properti.html?kw=${k.id}">Lihat yang masih tersedia</a>`}
    <button class="simpan-teks" type="button" data-simpan="${p.id}" aria-pressed="false">Simpan properti ini</button>
  </aside>
</div>
<section class="lokasi" style="--g:${k.gelap}">
  <div class="peta" id="peta" data-kw="${k.id}" data-x="${p.pos[0]}" data-y="${p.pos[1]}"${p.potong ? ` data-potong="potong-${n}"` : ''}></div>
  ${papan(R, k, 6)}
</section>
${jual && dijual ? `<section class="blok uang"><div class="kepala-blok"><h2>Uang yang perlu disiapkan</h2><p>Dihitung dari harga penawaran. Geser bila Anda ingin mencoba harga lain.</p></div>${biaya(p.harga, p.kw === 'parahyangan' ? '<b>Kota Baru Parahyangan ada di Kabupaten Bandung Barat, jadi potongan BPHTB-nya bisa berbeda dari Kota Bandung.</b> ' : '').replaceAll('{R}', R)}</section>` : ''}
<section class="blok"><div class="kepala-blok"><h2>Yang sepadan</h2></div><div class="kisi">${mirip.map(q => kartu(R, q)).join('')}</div></section>`,
  })
}
function papan(R, k, n = 8) {
  return `<div class="papan"><h2>Yang dekat dari sini</h2><ul>${k.dekat.slice(0, n).map(([t, j]) => { const [d, km] = arah[k.id][t]; return `<li><span class="ke" style="--d:${d}deg">${panah}</span><span>${t}<small>${j}</small></span><b>${km.toLocaleString('id-ID')} km</b></li>` }).join('')}</ul><p class="kecil">Jarak lurus dari tengah kawasan. Panah menunjuk arah sebenarnya, utara di atas.</p></div>`
}

// ---------------------------------------------------------------- kawasan
const penampang = () => { // potongan ketinggian sepanjang rute lima kawasan, dari data peta
  const D = peta.dem, t = (x, y) => { const u = (x - D.x0) / (D.x1 - D.x0) * (D.w - 1), v = (D.y1 - y) / (D.y1 - D.y0) * (D.h - 1), i = u | 0, j = v | 0, a = u - i, b = v - j, z = D.z, q = j * D.w + i; return (z[q] * (1 - a) + z[q + 1] * a) * (1 - b) + (z[q + D.w] * (1 - a) + z[q + D.w + 1] * a) * b }
  let L = 0; const T = [[0, t(...peta.titik.braga)]], H = [[0, 'braga']]
  for (const r of peta.rute) { let x = 0, y = 0; const q = []; for (let i = 0; i < r.p.length; i += 2) q.push([x += r.p[i], y += r.p[i + 1]]); for (let i = 1; i < q.length; i++) { const d = Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]), n = Math.ceil(d / 200); for (let s = 1; s <= n; s++) T.push([L + d * s / n, t(q[i - 1][0] + (q[i][0] - q[i - 1][0]) * s / n, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * s / n)]); L += d } H.push([L, r.ke]) }
  const X = d => 40 + d / L * 1320, Y = m => 330 - (m - 640) * 1.12, tk = d => T.reduce((a, b) => Math.abs(b[0] - d) < Math.abs(a[0] - d) ? b : a)
  const g = T.map(([d, m]) => `${X(d).toFixed(1)},${Y(m).toFixed(1)}`).join(' ')
  return `<figure class="penampang"><svg viewBox="0 -40 1400 440" role="img" aria-label="Penampang ketinggian perjalanan dari Braga, Buah Batu, Dago, Setiabudi, sampai Kota Baru Parahyangan">
  <defs>${H.slice(0, -1).map((h, i) => `<clipPath id="pt${i}"><rect x="${X(h[0])}" y="0" width="${X(H[i + 1][0]) - X(h[0]) + .5}" height="400"/></clipPath>`).join('')}<pattern id="arsir" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V10" stroke="#fff" stroke-width="2.6" opacity=".3"/></pattern></defs>
  ${H.slice(1).map((h, i) => `<polygon points="40,360 ${g} 1360,360" fill="${K[h[1]].warna}" clip-path="url(#pt${i})"/>`).join('')}
  <polygon points="40,360 ${g} 1360,360" fill="url(#arsir)"/><polyline points="${g}" fill="none" stroke="${W.tinta}" stroke-width="3.5" stroke-linejoin="round"/>
  ${H.map(([d, id]) => { const m = tk(d)[1], x = X(d), akhir = id === 'parahyangan'; return `<g><line x1="${x}" x2="${x}" y1="${Y(m)}" y2="${Y(m) - 34}" stroke="${W.tinta}" stroke-width="2"/><circle cx="${x}" cy="${Y(m)}" r="7" fill="${W.marka}" stroke="${W.tinta}" stroke-width="2.5"/><text x="${x + (id === 'braga' ? -6 : akhir ? 6 : 0)}" y="${Y(m) - 62}" text-anchor="${id === 'braga' ? 'start' : akhir ? 'end' : 'middle'}" class="pn">${K[id].pendek || K[id].nama}</text><text x="${x + (id === 'braga' ? -6 : akhir ? 6 : 0)}" y="${Y(m) - 42}" text-anchor="${id === 'braga' ? 'start' : akhir ? 'end' : 'middle'}">${K[id].mdpl} mdpl</text></g>` }).join('')}
  <text x="40" y="388">0 km</text><text x="1360" y="388" text-anchor="end">${Math.round(L / 1000)} km lewat jalan</text></svg></figure>`
}
halaman({
  file: 'kawasan.html', judul: 'Lima kawasan Bandung yang kami pegang | Ruas', kelas: 'h-kawasan', desk: 'Braga, Buah Batu, Dago, Setiabudi, dan Kota Baru Parahyangan: ketinggian, suasana, dan hal yang perlu diperiksa sebelum membeli.',
  badan: R => `<section class="buka-hal"><h1>Bandung naik turun, begitu juga pilihannya</h1><p>Lima kawasan kami dilihat dari samping, menurut ketinggian tanah di sepanjang jalannya.</p>${penampang()}</section>
<section class="pita-kawasan">${kawasan.map((k, i) => `<a href="${R}kawasan/${k.id}.html" style="--w:${k.warna}">${img(R, k.foto[0], fotoLain[k.foto[0]][1], { s: '(min-width:900px) 45vw, 100vw' })}<div><h2>${k.nama}</h2><p>${k.ringkas}</p><p>${k.hidup}</p><span class="lanjut">${aktif.filter(p => p.kw === k.id).length} properti tersedia ${panah}</span></div></a>`).join('')}</section>`,
})
for (const k of kawasan) {
  const L = aktif.filter(p => p.kw === k.id), a = A[k.agen], i = kawasan.indexOf(k), lain = kawasan[(i + 1) % kawasan.length], p = L.find(p => p.potong)
  halaman({
    file: `kawasan/${k.id}.html`, jejak: [['kawasan.html', 'Kawasan'], [`kawasan/${k.id}.html`, k.nama]], judul: `Properti di ${k.nama}, Bandung | Ruas`, warna: k.warna, kelas: 'h-kaw', js: ['kawasan'], gambar: k.foto[0],
    desk: `${k.ringkas} ${L.length} properti tersedia, dengan catatan hal yang perlu diperiksa sebelum membeli.`,
    badan: R => `<section class="kaw-muka" style="--g:${k.gelap}"><div class="peta" id="peta" data-kw="${k.id}"></div><div class="berdiri">${L.filter(p => p.potong).map(p => `<a class="rumah" data-x="${p.pos[0]}" data-y="${p.pos[1]}" href="${R}properti/${p.id}.html">${alas(R, p.kode.toLowerCase())}${potong(R, 'potong-' + p.kode.toLowerCase(), '')}${sketsa(R, p.kode.toLowerCase(), '')}<span class="plang"><b>${harga(p)}${p.tr === 'sewa' ? ' per tahun' : ''}</b><span>${p.judul}</span></span></a>`).join('')}</div><div class="kaw-judul${k.nama.length > 14 ? ' panjang' : ''}"><h1>${k.nama}</h1><p>${k.ringkas}</p></div></section>
<section class="kaw-isi">
  <div class="kaw-cerita"><h2>Rasanya tinggal di ${k.pendek || k.nama}</h2><p>${k.cerita}</p><p>${k.hidup}</p><div class="jujur"><h2>Yang perlu Anda tahu</h2><p>${k.perlu}</p></div></div>
  ${papan(R, k)}
</section>
<section class="kaw-foto n${k.foto.length}">${k.foto.map(f => `<figure>${img(R, f, fotoLain[f][1], { s: '60vw' })}</figure>`).join('')}</section>
<section class="blok"><div class="kepala-blok"><h2>Tersedia di ${k.nama}</h2></div><div class="kisi">${L.map(p => kartu(R, p)).join('')}</div></section>
<section class="orang"><div class="orang-foto">${potret(R, a)}</div><div><h2>${a.nama}</h2><p>${a.kata}</p><a class="tombol" href="${wa(`Halo ${a.nama.split(' ')[0]}, saya ingin bertanya tentang properti di ${k.nama}.`)}">Tanya ${a.nama.split(' ')[0]}</a></div></section>
<a class="berikut" href="${R}kawasan/${lain.id}.html" style="--w:${lain.warna}"><span>Lanjut ke</span><b>${lain.nama}</b>${panah}</a>`,
  })
}

// ---------------------------------------------------------------- agen
halaman({
  file: 'agen.html', judul: 'Agen properti Ruas di Bandung', kelas: 'h-agen', desk: 'Enam tenaga ahli Ruas Properti beserta kawasan dan nomor sertifikat kompetensinya.',
  badan: R => `<section class="buka-hal"><h1>Temui orangnya sebelum rumahnya</h1><p>Hubungi langsung agen kawasan yang Anda cari. Tidak ada operator di tengah.</p></section>
<section class="lembar-agen">${agen.map(a => { const k = K[a.kw]; return `<a href="${R}agen/${a.id}.html" style="--w:${a.id === 'fajar' ? W.tinta : k.warna}"><span class="lf">${potret(R, a)}</span><h2>${a.nama}</h2><p>${a.peran}</p></a>` }).join('')}</section>
<section class="blok"><div class="kepala-blok"><h2>Daftar tenaga ahli</h2><p>Kantor perantara properti wajib menampilkan daftar ini di situsnya, sesuai Permendag 33 Tahun 2025.</p></div>
<div class="gulir"><table><thead><tr><th>Nama</th><th>Tugas</th><th>Bekerja sejak</th><th>Bahasa</th><th>Sertifikat kompetensi</th></tr></thead><tbody>${agen.map((a, i) => `<tr><td><a href="${R}agen/${a.id}.html">${a.nama}</a></td><td>${a.peran}</td><td>${a.sejak}</td><td>${a.bahasa}</td><td>LSP 0000 ${i + 1} (contoh)</td></tr>`).join('')}</tbody></table></div></section>`,
})
for (const a of agen) {
  const k = K[a.kw], L = milik(a), T = properti.filter(p => p.agen === a.id && p.status === 'Terjual'), w = a.id === 'fajar' ? W.tinta : k.warna, d = a.nama.split(' ')[0]
  halaman({
    file: `agen/${a.id}.html`, jejak: [['agen.html', 'Agen'], [`agen/${a.id}.html`, a.nama]], judul: `${a.nama}, ${a.peran} | Ruas`, warna: w, kelas: 'h-orang', gambar: 'agen-' + a.id, desk: `${a.nama} memegang ${L.length} properti. ${a.kata}`,
    badan: R => `<section class="orang-muka"><h1>${a.nama}</h1><div class="orang-foto">${potret(R, a, 'fetchpriority="high"')}</div><div class="orang-ket"><p>${a.kata}</p><a class="tombol" href="${wa(`Halo ${d}, saya melihat profil Anda di situs Ruas.`)}">WhatsApp ${d}</a></div></section>
<section class="blok"><dl class="angka"><div><dt>Tugas</dt><dd>${a.peran}</dd></div><div><dt>Bekerja sejak</dt><dd>${a.sejak}</dd></div><div><dt>Bahasa</dt><dd>${a.bahasa}</dd></div><div><dt>Sedang dipegang</dt><dd>${L.length} properti</dd></div>${T.length ? `<div><dt>Terakhir terjual</dt><dd>${T.map(t => t.judul).join(', ')}</dd></div>` : ''}</dl></section>
<section class="blok"><div class="kepala-blok"><h2>Dipegang ${d} sekarang</h2></div><div class="kisi">${L.map(p => kartu(R, p)).join('')}</div></section>`,
  })
}

// ---------------------------------------------------------------- titip jual
halaman({
  file: 'jual.html', judul: 'Titip jual atau sewa properti di Bandung | Ruas', kelas: 'h-jual', js: ['jual'], desk: 'Cara kerja titip jual di Ruas, komisi sesuai aturan, dan dokumen yang perlu disiapkan.',
  badan: R => `<section class="jual-muka"><div><h1>Titipkan rumahnya, pegang tetap kuncinya</h1><p>Kami memotret, memeriksa berkas, dan menemani tiap kunjungan. Anda yang memutuskan harga.</p></div><div>${sketsa(R, 'rs-101', 'fetchpriority="high"')}${formJual(R)}</div></section>
<section class="blok"><div class="kepala-blok"><h2>Dari telepon pertama sampai serah kunci</h2></div>
<ol class="langkah">${[['Kunjungan dan foto', 'Agen kawasan datang, mengukur, dan memotret pada jam cahaya terbaik.', 'rs-101-1'], ['Periksa berkas', 'Sertifikat, izin bangunan, dan PBB dicocokkan sebelum iklan tayang.', 'rs-105-2'], ['Perjanjian tertulis', 'Komisi, jangka waktu, dan hak tiap pihak ditulis. Tidak ada kesepakatan lisan.', 'kunci-lebar'], ['Kunjungan calon pembeli', 'Selalu ditemani agen. Anda menerima catatan setelah tiap kunjungan.', 'rs-102-1'], ['Akta dan serah kunci', 'Pajak lunas, akta ditandatangani di hadapan PPAT, lalu kunci berpindah.', 'kunci']].map(([t, d, f], i) => `<li>${img(R, f, '', { s: '(min-width:900px) 30vw, 60vw' })}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
<section class="komisi" data-komisi><div><h2>Komisi dibayar setelah transaksi selesai</h2><p>Aturan menetapkan batasnya: 2% sampai 5% untuk jual beli, 5% sampai 8% untuk sewa. Angka pastinya ditulis di perjanjian.</p><p class="kecil">Dasar: Permendag 33 Tahun 2025, Lampiran I. <a href="https://peraturan.bpk.go.id/Details/332960/permendag-no-33-tahun-2025">Baca peraturannya</a></p></div>
<div class="komisi-hitung"><div class="pilah"><label><input type="radio" name="kj" value="jual" checked><span>Jual</span></label><label><input type="radio" name="kj" value="sewa"><span>Sewa</span></label></div>
<label class="gelincir">Harga transaksi <output data-o="harga"></output><input type="range" name="harga" min="500" max="10000" step="50" value="2350"></label>
<label class="gelincir">Komisi <output data-o="persen"></output><input type="range" name="persen" min="2" max="5" step="0.5" value="3"></label>
<p class="komisi-hasil"><output data-o="hasil"></output></p></div></section>
<section class="blok"><div class="kepala-blok"><h2>Siapkan enam berkas ini</h2><p>Centang yang sudah ada. Daftarnya tersimpan di peramban Anda.</p></div><ul class="centang" data-centang="berkas">${['Sertifikat asli (SHM, HGB, atau SHMSRS)', 'IMB atau PBG', 'Bukti bayar PBB lima tahun terakhir', 'KTP dan KK pemilik, juga pasangan', 'NPWP pemilik', 'Tagihan listrik dan air terakhir'].map((t, i) => `<li><label><input type="checkbox" value="${i}"><span>${t}</span></label></li>`).join('')}</ul></section>`,
})

// ---------------------------------------------------------------- hitung biaya
halaman({
  file: 'simulasi.html', judul: 'Hitung biaya beli rumah dan cicilan KPR | Ruas', kelas: 'h-hitung', js: ['biaya', 'kpr'], desk: 'Hitung BPHTB, honor PPAT, balik nama, pajak penjual, komisi, dan cicilan KPR untuk rumah seken di Bandung.',
  badan: R => `<section class="blok uang pertama"><div class="kepala-blok"><h1>Hitung sampai rupiah terakhir</h1><p>Biaya transaksi dulu, lalu cicilannya.</p></div>${biaya(2350).replaceAll('{R}', R)}</section>
<section class="blok kpr" data-kpr><div class="kepala-blok"><h2>Cicilan per bulan</h2><p>Kolom menunjukkan ke mana cicilan tiap tahun pergi.</p></div>
<div class="kpr-isi"><div class="kpr-atur">
<label class="gelincir">Harga rumah <output data-o="harga"></output><input type="range" name="harga" min="500" max="10000" step="50" value="2350"></label>
<label class="gelincir">Uang muka <output data-o="dp"></output><input type="range" name="dp" min="10" max="60" step="5" value="20"></label>
<label class="gelincir">Lama cicilan <output data-o="tenor"></output><input type="range" name="tenor" min="5" max="30" step="1" value="20"></label>
<label class="gelincir">Bunga per tahun <output data-o="bunga"></output><input type="range" name="bunga" min="4" max="13" step="0.25" value="8"></label></div>
<div class="kpr-hasil"><p class="kpr-angka"><output data-o="cicil"></output></p><p data-o="ket"></p><div class="kolom" data-kolom role="img"></div><p class="kunci-warna"><span class="pk">Pokok</span><span class="bg">Bunga</span></p><p class="kecil" data-o="tahun">Sorot atau ketuk satu kolom untuk melihat rinciannya.</p></div></div>
<p class="kecil">Memakai bunga tetap sepanjang tenor. Bank umumnya memakai bunga tetap beberapa tahun lalu mengambang, jadi minta tabel angsuran resminya.</p></section>`,
})

// ---------------------------------------------------------------- panduan
halaman({
  file: 'panduan.html', judul: 'Panduan beli dan jual rumah di Bandung | Ruas', kelas: 'h-panduan', desk: 'Panduan biaya, harga, dan pemeriksaan sertifikat, dengan sumber yang bisa dibuka.',
  badan: R => `<section class="buka-hal"><h1>Panduan dengan sumber yang bisa Anda buka</h1></section><section class="panduan-daftar">${artikel.map(a => `<a href="${R}panduan/${a.id}.html">${img(R, a.foto, '', { s: '(min-width:900px) 50vw, 100vw' })}<div><h2>${a.judul}</h2><p>${a.ringkas}</p><p class="kecil">${tgl(a.tgl)}, ${a.menit} menit baca</p></div></a>`).join('')}</section>`,
})
for (const a of artikel) {
  const lain = artikel.filter(b => b !== a)
  halaman({ file: `panduan/${a.id}.html`, jejak: [['panduan.html', 'Panduan'], [`panduan/${a.id}.html`, a.judul]], judul: `${a.judul} | Ruas`, kelas: 'h-artikel', js: a.js || [], gambar: a.foto, desk: a.ringkas,
    badan: R => `<article class="artikel"><header><h1>${a.judul}</h1><p>${a.ringkas}</p><p class="kecil">Diperbarui ${tgl(a.tgl)}, ${a.menit} menit baca</p></header>${img(R, a.foto, fotoLain[a.foto]?.[1] || '', { s: '100vw', cepat: true, kelas: 'artikel-foto' })}<div class="prosa">${a.isi({ R, biaya: h => biaya(h).replaceAll('{R}', R) })}</div></article>
<section class="blok baca"><div class="kepala-blok"><h2>Lanjut baca</h2></div><div class="baca-daftar dua">${lain.map(b => `<a href="${b.id}.html">${img(R, b.foto, '', { s: '45vw' })}<h3>${b.judul}</h3><p>${b.ringkas}</p></a>`).join('')}</div></section>` })
}

// ---------------------------------------------------------------- tentang, kontak, privasi, 404
halaman({
  file: 'tentang.html', judul: 'Tentang kantor Ruas Properti', kelas: 'h-tentang', desk: 'Cara kerja Ruas Properti dan izin usahanya.',
  badan: R => `<section class="tentang-muka">${img(R, 'buahbatu-kota', fotoLain['buahbatu-kota'][1], { cepat: true })}<h1>Kami hanya menjual di jalan yang kami kenal</h1></section>
<section class="kaw-isi"><div class="kaw-cerita"><p>Ruas memegang lima kawasan, bukan seluruh Bandung. Bila Anda mencari di luar itu, kami katakan sejak awal dan mengenalkan Anda ke kantor lain.</p><p>Setiap properti di situs ini pernah kami datangi. Bila ada kekurangan, Anda membacanya di halaman yang sama dengan fotonya.</p>${img(R, 'braga-trotoar', fotoLain['braga-trotoar'][1], { s: '45vw', kelas: 'tentang-foto' })}</div>
<div class="janji"><h2>Yang bisa Anda pegang</h2><ul><li><b>Berkas dilihat dulu, baru diiklankan.</b> Sertifikat dan izin bangunan dicocokkan dengan kondisi rumah.</li><li><b>Yang terjual langsung ditandai.</b> Halamannya tetap ada sebagai arsip harga.</li><li><b>Semua kesepakatan tertulis.</b> Termasuk siapa membayar komisi dan kapan.</li><li><b>Tidak ada janji pasti laku.</b> Kami menyarankan harga, pasar yang menjawab.</li></ul></div></section>
<section class="blok"><div class="kepala-blok"><h2>Izin usaha</h2></div><dl class="angka"><div><dt>Badan usaha</dt><dd>${situs.badan}</dd></div><div><dt>Nomor induk berusaha</dt><dd>${situs.izin}</dd></div><div><dt>Sertifikat standar</dt><dd>${situs.standar}</dd></div><div><dt>Tenaga ahli</dt><dd><a href="${R}agen.html">${agen.length} orang, lihat daftarnya</a></dd></div></dl></section>`,
})
halaman({
  file: 'kontak.html', judul: 'Kontak dan jam buka Ruas Properti', kelas: 'h-kontak', js: ['kontak'], desk: 'Alamat, jam buka, dan formulir pesan Ruas Properti di Braga, Bandung.', warna: K.braga.warna,
  badan: R => `<section class="kontak-muka"><div class="peta" id="peta" data-kw="braga"></div><div class="kontak-kotak"><h1>Mampir ke Braga</h1><p data-buka="${situs.jam.join(',')}">Buka setiap hari, ${situs.jam[0]}.00 sampai ${situs.jam[1]}.00</p><p>${situs.alamat}<br>Sekitar 0,9 km dari Stasiun Bandung</p>
<form class="form" data-wa="Halo Ruas, saya ingin bertanya."><label>Nama<input name="Nama" required autocomplete="name"></label><label>Pesan<textarea name="Pesan" rows="3" required></textarea></label><button class="tombol">Kirim lewat WhatsApp</button></form></div></section>`,
})
halaman({
  file: 'privasi.html', judul: 'Privasi | Ruas', kelas: 'h-artikel', desk: 'Data apa yang dipakai situs Ruas dan data apa yang tidak.',
  badan: R => `<article class="artikel"><header><h1>Privasi</h1><p>Contoh teks. Sesuaikan dengan praktik kantor Anda sebelum tayang.</p></header><div class="prosa"><h2>Yang tersimpan di perangkat Anda</h2><p>Daftar properti yang Anda simpan dan centang berkas disimpan di peramban Anda sendiri. Kami tidak bisa melihatnya. Hapus data situs di peramban untuk menghilangkannya.</p><h2>Yang Anda kirim</h2><p>Formulir di situs ini membuka WhatsApp dengan pesan yang sudah terisi. Situs tidak menyimpan isinya. Pesan baru terkirim setelah Anda menekan kirim di WhatsApp.</p><h2>Pihak lain</h2><p>Huruf dimuat dari Google Fonts dan pustaka animasi dari jsDelivr. Keduanya menerima alamat IP Anda saat halaman dibuka.</p></div></article>`,
})
halaman({
  file: '404.html', judul: 'Halaman tidak ditemukan | Ruas', kelas: 'h-404', desk: 'Halaman tidak ditemukan.',
  badan: R => `<section class="buntu">${sketsa(R, 'rs-112', '')}<h1>Jalan ini buntu</h1><p>Halamannya sudah pindah, atau propertinya sudah tidak kami pegang.</p><a class="tombol" href="properti.html">Kembali ke daftar properti</a></section>`,
})

// ---------------------------------------------------------------- data untuk peramban
fs.writeFileSync(new URL('js/data.js', O), `// Dibuat oleh alat/bangun.mjs. Ubah alat/data.mjs, bukan berkas ini.
export const WA = ${JSON.stringify(situs.wa)}
export const warna = ${JSON.stringify(W)}
export const kawasan = ${JSON.stringify(Object.fromEntries(kawasan.map(k => [k.id, { nama: k.nama, warna: k.warna, gelap: k.gelap, titik: peta.titik[k.id] }])))}
export const properti = ${JSON.stringify(properti.map(p => ({ id: p.id, kw: p.kw, tr: p.tr, h: p.harga, kt: p.kt, lb: p.lb, lebar: p.lebar, jenis: p.jenis, srt: p.sertifikat, kpr: p.kpr, st: p.status, baru: p.baru, pos: p.pos, judul: p.judul, teks: harga(p) })))}
`)
fs.writeFileSync(new URL('foto/ikon.svg', O), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>rect{fill:${W.tinta}}@media(prefers-color-scheme:dark){rect{fill:${K.dago.warna}}}</style><rect width="32" height="32" rx="6"/><path d="M16 4v6M16 13v6M16 22v6" stroke="${W.marka}" stroke-width="5"/></svg>`)
fs.writeFileSync(new URL('css/warna.css', O), `/* Dibuat oleh alat/bangun.mjs dari alat/data.mjs. */\n:root {\n${Object.entries(W).map(([n, v]) => `  --${n}: ${v};`).join('\n')}\n}\n`)
fs.writeFileSync(new URL('sitemap.xml', O), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${dibuat.filter(f => f !== '404.html').map(f => `<url><loc>${situs.url}${f}</loc></url>`).join('\n')}\n</urlset>\n`)
console.log(dibuat.length + ' halaman')
