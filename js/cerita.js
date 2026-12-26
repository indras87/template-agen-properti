// Cerita beranda: satu kamera berjalan dari seluruh kota ke lima kawasan mengikuti jalan sungguhan.
import gsap from 'gsap'
import { kawasan as DK, properti } from './data.js'
import { hemat, akar } from './umum.js'

const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)]
const cerita = $('#cerita'), panggung = $('.panggung'), pembuka = $('.pembuka'), kepala = $('.kepala'), trayek = $('.trayek'), cari = $('[data-cari]')
const rumah = $$('.panggung .rumah').map(el => ({ el, id: el.dataset.kw, x: +el.dataset.x, y: +el.dataset.y, r: $('img', el).getAttribute('width') / $('img', el).getAttribute('height') }))
const henti = $$('.henti'), ID = henti.map(h => h.dataset.kw), R = Object.fromEntries(rumah.map(r => [r.id, r]))

const AWAL = .6, PERGI = 1, DIAM = 1.2, TOTAL = AWAL + ID.length * (PERGI + DIAM) - .2
const mix = (a, b, t) => a + (b - a) * t, jepit = v => Math.min(1, Math.max(0, v)), sm = (a, b, v) => { const t = jepit((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const pantul = t => { const c = 1.7, u = t - 1; return t <= 0 ? 0 : 1 + (c + 1) * u * u * u + c * u * u }
const ARAH = { braga: -20, buahbatu: 26, dago: -16, setiabudi: 22, parahyangan: -24 }
const ponsel = () => innerWidth < 900 && innerHeight >= 520 // panel di bawah; selain itu panel di kiri

// Tata letak dihitung dari ruang kosong yang benar-benar ada di layar, lalu disimpan sampai ukurannya berubah.
let TL = null
const segar = new ResizeObserver(() => { TL = null })
const tata = () => {
  if (TL || !P) return TL
  const W = panggung.clientWidth, H = panggung.clientHeight, hd = kepala.offsetHeight, tr = trayek.offsetHeight
  TL = { W, H, henti: {} }
  for (const h of henti) { // tiap kawasan: rumah tidak boleh menyentuh menu, panel, foto, atau trayek
    const id = h.dataset.kw, r = R[id], pn = $('.henti-teks', h), ft = $('.henti-foto', h), lg = $('.plang', r.el).offsetHeight + 20
    const a = ponsel() ? { l: 14, r: W - 14, t: hd + 6, b: pn.offsetTop - 14 } : { l: pn.offsetLeft + pn.offsetWidth + 26, r: W - 18, t: hd + 6, b: (ft.offsetHeight ? ft.offsetTop : H - tr) - 14 }
    const tg = Math.max(40, Math.min(a.b - a.t - lg, ponsel() ? H * .32 : H * .46, (a.r - a.l) / r.r)), sisa = Math.max(0, a.b - a.t - lg - tg)
    TL.henti[id] = { L: tg * r.r, g: [(a.l + a.r) / 2 / W - .5, (a.t + lg + tg + sisa * .55) / H - .5] }
  }
  // seluruh kota: kamera mundur sampai kelima rumah muat di antara judul dan kotak pencarian
  const h1 = $('h1', pembuka), at = h1.offsetTop + h1.offsetHeight + 8, bw = cari.offsetTop - 14, tegak = W / H < .9, D = tegak ? { x: -200, y: 900, turun: 50, arah: 70 } : { x: -700, y: 300, turun: 25, arah: 0 }
  const muat = (sk, turun) => {
    rumah.forEach(r => { r.kecil = (tegak ? Math.min(94, H * .1 * r.r) : Math.min(W * .118, H * .165 * r.r)) * sk })
    for (let j = tegak ? 260 : 170; j < 1100; j *= 1.035) {
      Object.assign(P.K, D, { jarak: j, turun }); P.geser(0, 0); P.pasang(); const O = rumah.map(r => ({ r, ...P.layar(r.x, r.y) }))
      const x0 = Math.min(...O.map(o => o.x - o.r.kecil / 2)), x1 = Math.max(...O.map(o => o.x + o.r.kecil / 2)), y0 = Math.min(...O.map(o => o.y - o.r.kecil / o.r.r)), y1 = Math.max(...O.map(o => o.y))
      if (x1 - x0 > W - 24 || y1 - y0 > bw - at) continue
      const gx = (W - x0 - x1) / 2, gy = at + (bw - at - (y1 - y0)) * .6 - y0; TL.kota = { ...D, turun, jarak: j, g: [gx / W, gy / H] }
      O.forEach(o => { o.x += gx; o.x0 = o.x }) // rumah yang bersinggungan digeser menyamping sedikit
      for (let n = 0; n < 60; n++) for (const a of O) for (const b of O) { if (a === b || a.x > b.x) continue; const jr = (a.r.kecil + b.r.kecil) / 2 + 5 - (b.x - a.x), tm = a.y > b.y ? a.y - a.r.kecil / a.r.r < b.y + 3 : b.y - b.r.kecil / b.r.r < a.y + 3; if (jr > 0 && tm) { a.x = Math.max(12 + a.r.kecil / 2, a.x - jr / 2); b.x = Math.min(W - 12 - b.r.kecil / 2, b.x + jr / 2) } }
      O.forEach(o => { o.r.dx = o.x - o.x0 }); return j
    }
    return 1e4
  }
  const coba = [1, .8, .64].flatMap(sk => (tegak ? [50, 42, 35, 29] : [25, 21]).map(turun => [sk, turun, muat(sk, turun) * (1 + (D.turun - turun) * .012) / sk ** .6])).sort((a, b) => a[2] - b[2]); muat(coba[0][0], coba[0][1])
  TL.kota ??= { ...D, jarak: 600, g: [0, .1] }
  // pratinjau saat kawasan dipilih di kalimat pencarian
  TL.pra = id => { const r = R[id], h = Math.min((bw - at) * .62, W * .6 / r.r, H * .3); return { L: h * r.r, g: [0, (at + h + (bw - at - h) * .35) / H - .5] } }
  return TL
}
const kota = () => ({ ...(tata()?.kota || { x: -700, y: 300, jarak: 230, turun: 25, arah: 0, g: [0, .17] }) })
const dekat = id => ({ x: R[id].x, y: R[id].y, jarak: ponsel() ? 13 : 10.5, turun: 30, arah: ARAH[id], g: tata()?.henti[id].g || [0, 0] })

let P = null, p = 0, ps = -1, tetikus = 0, tk = 0, aktif = null
const pra = { t: 0, id: 'dago' }, masuk = { t: hemat ? 1 : 0, r: ID.map(() => hemat ? 1 : 0), isi: ID.map(() => hemat ? 1 : 0) } // isi: dari sketsa (0) ke foto (1)

const hitungP = () => { const r = cerita.getBoundingClientRect(); return jepit(-r.top / (r.height - innerHeight)) * TOTAL }
const posisi = i => (AWAL + i * (PERGI + DIAM) + PERGI + DIAM * .35) / TOTAL * (cerita.offsetHeight - innerHeight) + cerita.offsetTop

function lukis() {
  const q = p - AWAL
  let i = Math.floor(q / (PERGI + DIAM)), s = q - i * (PERGI + DIAM) // langkah ke-i, posisi di dalamnya
  if (q < 0) { i = 0; s = 0 } if (i >= ID.length) { i = ID.length - 1; s = PERGI + DIAM }
  let t = jepit(s / PERGI); const d = jepit((s - PERGI) / DIAM)
  if (hemat) t = t < .5 ? 0 : 1
  const tuju = ID[i], dari = i ? ID[i - 1] : null, e = sm(0, 1, t), A = dari ? dekat(dari) : kota(), B = dekat(tuju)
  if (!dari && pra.t > 0) { const z = { ...dekat(pra.id), jarak: ponsel() ? 60 : 46, turun: 46, arah: ARAH[pra.id] * .6, g: tata()?.pra(pra.id).g || [0, .1] }; for (const k of ['x', 'y', 'turun', 'arah']) A[k] = mix(A[k], z[k], pra.t); A.g = [mix(A.g[0], z.g[0], pra.t), mix(A.g[1], z.g[1], pra.t)]; A.jarak = Math.exp(mix(Math.log(A.jarak), Math.log(z.jarak), pra.t)) }

  if (P) {
    const K = P.K, puncak = Math.sin(Math.PI * e)
    if (dari) {
      const [rx, ry] = P.titikRute(i - 1, e), [r2, r3] = P.titikRute(i - 1, jepit(e + .08)), x = (rx + r2) / 2, y = (ry + r3) / 2, w1 = sm(0, .3, t), w2 = sm(.62, 1, t)
      K.x = mix(mix(A.x, x, w1), B.x, w2); K.y = mix(mix(A.y, y, w1), B.y, w2)
      const jauh = Math.min(ponsel() ? 190 : 130, Math.max(48, P.U.rute[i - 1].km * 8)); K.jarak = Math.exp(mix(mix(Math.log(A.jarak), Math.log(B.jarak), e), Math.log(jauh), puncak ** .8))
      K.turun = mix(mix(A.turun, B.turun, e), 56, puncak); K.arah = mix(A.arah + 12, B.arah, e)
    } else {
      const c = 1 - (1 - e) ** 2.2; K.x = mix(A.x, B.x, c); K.y = mix(A.y, B.y, c)
      K.jarak = Math.exp(mix(Math.log(A.jarak), Math.log(B.jarak), e)); K.turun = mix(A.turun, B.turun, sm(.35, 1, t)); K.arah = mix(A.arah, B.arah, e) + tk * 3 * (1 - e)
    }
    K.arah += d * 12
    P.geser(mix(A.g[0], B.g[0], e), mix(A.g[1], B.g[1], e))
    const latar = !dari && pra.t > .01 && t === 0 ? P.warna('kota', pra.id, pra.t) : P.warna(dari || (pra.t > .5 ? pra.id : 'kota'), tuju, sm(.25, .75, t))
    panggung.style.setProperty('--dasar', latar); panggung.style.setProperty('--pra', dari ? 0 : pra.t * (1 - e))
    ID.forEach((id, j) => P.naik(id, j === i ? sm(.6, 1.15, t + d * .5) : j === i - 1 ? 1 - sm(.05, .35, t) : (!i && id === pra.id ? pra.t * (1 - e) : 0)))
    P.rute(dari ? i - 1 : -1, e)
  }

  // rumah berdiri: kecil di seluruh kota, besar di kawasannya
  rumah.forEach((r, j) => {
    const kt = dari ? 0 : (1 - sm(.12, .5, t)) * masuk.r[ID.indexOf(r.id)] * (r.id === pra.id ? 1 : 1 - sm(0, .5, pra.t)), sini = r.id === tuju ? sm(.66, .98, t) : r.id === dari ? 1 - sm(0, .2, t) : 0
    const w = Math.max(kt, sini); if (!P || w < .01) { r.el.style.visibility = 'hidden'; return }
    const M = tata(), L = sini >= kt ? M.henti[r.id].L : r.id === pra.id ? mix(r.kecil, M.pra(r.id).L, pra.t) : r.kecil, o = P.layar(r.x, r.y)
    if (sini < kt) o.x += (r.dx || 0) * (1 - sm(0, .3, t)) * (1 - pra.t)
    const isi = hemat || (sini && r.id === dari) ? 1 : sini >= kt ? sm(.06, .42, d) : masuk.isi[ID.indexOf(r.id)]
    r.el.style.cssText = `visibility:visible;transform:translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px);z-index:${Math.round(o.y)};--lb:${L.toFixed(0)}px;--tb:${(L / r.r * w).toFixed(0)}px;--tegak:${Math.max(0, pantul(w)).toFixed(3)};--pl:${sini > .95 && isi > .55 ? 1 : 0};--isi:${isi.toFixed(3)}`
  })

  // teks
  const h = dari ? 0 : 1 - sm(.0, .3, t); pembuka.style.opacity = h; pembuka.style.visibility = h < .02 ? 'hidden' : ''; pembuka.style.transform = `translateY(${(1 - h) * -70}px)`
  const kini = s > PERGI * .86 && (d < .97 || i === ID.length - 1) && q > 0 ? tuju : null
  if (kini !== aktif) { aktif = kini; henti.forEach(x => { x.classList.toggle('aktif', x.dataset.kw === kini); x.inert = x.dataset.kw !== kini }) }
  $$('[data-ke]', trayek).forEach((a, j) => j === (t > .6 ? i : i - 1) && q > 0 ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
  trayek.classList.toggle('tampil', q > .3); trayek.style.setProperty('--maju', jepit((i - 1 + e) / (ID.length - 1)))
  const putih = q > 0 && (dari || t > .4) || pra.t > .25; kepala.classList.toggle('terang', !!putih); panggung.classList.toggle('gelap', !!putih); pembuka.style.color = pra.t > .25 ? '#fff' : ''
  if (!P) { panggung.style.setProperty('--dasar', q > .5 ? DK[tuju].warna : 'var(--bidang)'); panggung.style.background = q > .5 ? DK[tuju].warna : ''; $('#peta').style.visibility = q > .5 ? 'hidden' : '' } // peta gagal dimuat: warna kawasan saja
}

function detak() {
  const g = hitungP(); p += (g - p) * (hemat ? 1 : .16); if (Math.abs(g - p) < .0005) p = g
  tk += (tetikus - tk) * .06
  if (cerita.getBoundingClientRect().bottom > 0) lukis()
}
if (matchMedia('(hover:hover)').matches && !hemat) panggung.addEventListener('pointermove', e => { tetikus = e.clientX / innerWidth * 2 - 1 })

// lompat lewat trayek
const lompat = y => document.documentElement.scrollTo ? scrollTo({ top: y, behavior: hemat ? 'auto' : 'smooth' }) : scrollTo(0, y)
let gulir = null; document.addEventListener('gulir-siap', e => gulir = e.detail)
$('.lewati').addEventListener('click', e => { // langsung, tanpa terbang melewati lima kawasan
  e.preventDefault(); e.stopPropagation(); const s = $('#terbaru'), y = s.getBoundingClientRect().top + scrollY; gulir ? gulir.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); s.tabIndex = -1; s.focus({ preventScroll: true })
})
trayek.addEventListener('click', e => { const a = e.target.closest('[data-ke]'); if (!a) return; e.preventDefault(); e.stopPropagation(); const y = posisi(ID.indexOf(a.dataset.ke)); gulir ? gulir.scrollTo(y, { duration: 1.6 }) : lompat(y) })

// kalimat pencarian: memilih kawasan menggerakkan peta
const jumlah = $('[data-jumlah]')
const HJ = [['', 'berapa pun'], ['2000', 'Rp2 miliar'], ['4000', 'Rp4 miliar'], ['7000', 'Rp7 miliar'], ['10000', 'Rp10 miliar']], HS = [['', 'berapa pun'], ['50', 'Rp50 juta per tahun'], ['100', 'Rp100 juta per tahun'], ['200', 'Rp200 juta per tahun']]
const hitung = () => { const f = new FormData(cari); jumlah.textContent = properti.filter(x => x.st !== 'Terjual' && x.tr === f.get('tr') && (!f.get('kw') || x.kw === f.get('kw')) && (!f.get('maks') || x.h <= +f.get('maks'))).length }
cari.addEventListener('change', e => {
  if (e.target.name === 'tr') cari.maks.innerHTML = (cari.tr.value === 'sewa' ? HS : HJ).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')
  if (e.target.name === 'kw') { const v = cari.kw.value; gsap.killTweensOf(pra); const pindah = () => { pra.id = v; gsap.to(pra, { t: 1, duration: hemat ? 0 : 1.3, ease: 'power3.inOut' }) }; !v ? gsap.to(pra, { t: 0, duration: hemat ? 0 : 1, ease: 'power3.inOut' }) : pra.t > .05 && pra.id !== v ? gsap.to(pra, { t: 0, duration: hemat ? 0 : .6, ease: 'power2.inOut', onComplete: pindah }) : pindah() }
  hitung()
})
hitung()

// pembukaan: jalan digambar dari pusat kota, lalu rumah-rumah berdiri
const kata = $$('.pembuka h1 span')
if (!hemat && scrollY < innerHeight) { gsap.from(kata.map(k => { const s = document.createElement('i'); s.style.cssText = 'display:inline-block;font-style:normal'; s.append(...k.childNodes); k.append(s); return s }), { yPercent: 112, duration: 1, ease: 'expo.out', stagger: .12, delay: .1 }); gsap.from(cari, { y: 90, opacity: 0, duration: .8, ease: 'expo.out', delay: .55 }) }
gsap.ticker.add(detak); lukis()

try {
  const { buatPeta } = await import('./peta.js')
  P = await buatPeta($('#peta'), { akar, intro: !hemat })
  const awal = scrollY < innerHeight * .5 && !hemat
  if (awal) { gsap.to(masuk, { t: 1, duration: 2.6, ease: 'power2.inOut', onUpdate: () => P.buka(masuk.t) }); ID.forEach((_, j) => gsap.to(masuk.r, { [j]: 1, duration: .55, delay: .9 + j * .16, ease: 'power1.out' })); ID.forEach((_, j) => gsap.to(masuk.isi, { [j]: 1, duration: 1.1, delay: 2 + j * .18, ease: 'power1.inOut' })) }
  else { P.buka(1.6); masuk.r.fill(1); masuk.isi.fill(1) }
  window.ruasPeta = P; [panggung, cari, $('h1', pembuka), ...$$('.henti-teks')].forEach(e => segar.observe(e)); document.fonts?.ready.then(() => { TL = null })
} catch (g) { console.warn('Peta 3D tidak tersedia:', g.message); P = null; $('#peta').classList.add('gagal'); $('#peta').style.backgroundImage = `url(${akar}foto/peta-diam.webp)` }
