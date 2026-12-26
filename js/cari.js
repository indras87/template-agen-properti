// Daftar properti: saringan, alamat URL, dan peta selalu sama.
import { properti, kawasan } from './data.js'
import { akar, tersimpan } from './umum.js'
const $ = s => document.querySelector(s), f = $('[data-saring]'), daftar = $('[data-daftar]'), urut = $('[data-urut]'), stat = $('[data-status]'), titik = $('[data-titik]'), D = Object.fromEntries(properti.map(p => [p.id, p])), kartu = Object.fromEntries([...daftar.children].map(k => [k.dataset.id, k]))
const HJ = [['', 'Berapa pun'], ['2000', 'Rp2 miliar'], ['4000', 'Rp4 miliar'], ['7000', 'Rp7 miliar'], ['10000', 'Rp10 miliar']], HS = [['', 'Berapa pun'], ['50', 'Rp50 juta per tahun'], ['100', 'Rp100 juta per tahun'], ['200', 'Rp200 juta per tahun']]
const isiHarga = v => { f.maks.innerHTML = (f.tr.value === 'sewa' ? HS : HJ).map(([a, t]) => `<option value="${a}">${t}</option>`).join(''); f.maks.value = v || ''; if (f.maks.selectedIndex < 0) f.maks.value = '' }

const baca = () => { const u = new URLSearchParams(location.search); f.tr.value = u.get('tr') === 'sewa' ? 'sewa' : 'jual'; isiHarga(u.get('maks')); for (const n of ['kw', 'kt', 'jenis', 'srt', 'lebar']) { f[n].value = u.get(n) || ''; if (f[n].selectedIndex < 0) f[n].value = '' } for (const n of ['kpr', 'simpan']) f[n].checked = u.get(n) === '1'; urut.value = u.get('urut') || 'baru'; if (urut.selectedIndex < 0) urut.value = 'baru' }
let P = null, tampil = [], tanda = {}
const lihat = tulis => {
  const v = Object.fromEntries(new FormData(f)), s = tersimpan()
  tampil = properti.filter(p => v.simpan ? s.includes(p.id) : p.st !== 'Terjual' && p.tr === v.tr).filter(p => (!v.kw || p.kw === v.kw) && (!v.maks || p.h <= +v.maks) && (!v.kt || p.kt >= +v.kt) && (!v.jenis || p.jenis === v.jenis) && (!v.srt || p.srt === v.srt) && (!v.lebar || (p.lebar || 0) >= +v.lebar) && (!v.kpr || p.kpr))
    .sort({ baru: (a, b) => b.baru.localeCompare(a.baru), murah: (a, b) => a.h - b.h, mahal: (a, b) => b.h - a.h, luas: (a, b) => b.lb - a.lb }[urut.value])
  Object.values(kartu).forEach(k => k.hidden = true); tampil.forEach(p => { kartu[p.id].hidden = false; daftar.append(kartu[p.id]) })
  document.querySelector('.kosong').hidden = tampil.length > 0
  stat.textContent = v.simpan ? `${tampil.length} properti tersimpan` : `${tampil.length} properti ${v.tr === 'jual' ? 'dijual' : 'disewakan'}${v.kw ? ' di ' + kawasan[v.kw].nama : ''}`
  if (tulis) { const u = new URLSearchParams(Object.entries(v).filter(([k, x]) => x && !(k === 'tr' && x === 'jual'))); if (urut.value !== 'baru') u.set('urut', urut.value); history.replaceState(null, '', u.size ? '?' + u : location.pathname) }
  Object.entries(tanda).forEach(([id, a]) => a.hidden = !tampil.includes(D[id])); bidik(v.kw)
}
let G = { id: null }
const bidik = kw => {
  if (!P) return
  const L = tampil.length ? tampil : properti.filter(p => p.st !== 'Terjual'), X = L.map(p => p.pos[0]), Y = L.map(p => p.pos[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), a = $('#peta').clientWidth / $('#peta').clientHeight
  const arah = !kw && x1 - x0 > 6000 && a < 1.2 ? 62 : 0, bs = Math.max(9, Math.hypot(x1 - x0, y1 - y0) * .01)
  const tuju = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, jarak: kw ? Math.max(19, bs * 3.4) : Math.min(420, bs * (arah ? 3 : 2.3 / Math.min(1, a))), turun: kw ? 48 : 60, arah }
  const K = P.K, awal = { ...K }, w0 = G.id || 'kota', w1 = kw || 'kota', t0 = performance.now(), n0 = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1100; G.id = w1
  const jalan = G.jalan = t => { if (jalan !== G.jalan) return; const e = Math.min(1, Math.max(0, (t - t0) / n0)), s = 1 - (1 - e) ** 3; for (const k of ['x', 'y', 'turun', 'arah']) K[k] = awal[k] + (tuju[k] - awal[k]) * s; K.jarak = Math.exp(Math.log(awal.jarak) + (Math.log(tuju.jarak) - Math.log(awal.jarak)) * s); P.warna(w0, w1, s); for (const id in kawasan) P.naik(id, id === w1 ? s : id === w0 ? 1 - s : 0); if (e < 1) requestAnimationFrame(jalan) }
  requestAnimationFrame(jalan)
}
baca(); f.addEventListener('change', e => { if (e.target.name === 'tr') isiHarga(''); lihat(true) }); f.addEventListener('submit', e => e.preventDefault()); urut.addEventListener('change', () => lihat(true)); addEventListener('popstate', () => { baca(); lihat() }); document.addEventListener('simpan-berubah', () => f.simpan.checked && lihat())
lihat()
document.addEventListener('click', e => { const d = f.querySelector('details'); if (d.open && !d.contains(e.target)) d.open = false })
addEventListener('keydown', e => { if (e.key === 'Escape') f.querySelector('details').open = false })

const ganti = $('.ganti-peta'); ganti.addEventListener('click', () => { const b = document.body.classList.toggle('peta-buka'); ganti.setAttribute('aria-pressed', b); ganti.textContent = b ? 'Lihat daftar' : 'Lihat peta'; if (b) { mulai(); setTimeout(() => bidik(f.kw.value), 60) } })
let siap = null
const mulai = () => siap ??= (async () => {
  try {
    const { buatPeta } = await import('./peta.js'); P = await buatPeta($('#peta'), { akar, intro: false }); P.geser(0, matchMedia('(max-width:899px)').matches ? -.08 : -.03)
    for (const p of properti) { const a = document.createElement('a'); a.href = `${akar}properti/${p.id}.html`; a.textContent = p.teks; a.setAttribute('aria-label', `${p.judul}, ${p.teks}`); a.style.setProperty('--w', kawasan[p.kw].warna); titik.append(a); tanda[p.id] = a
      const k = kartu[p.id], s = b => { a.classList.toggle('sorot', b) }; k.addEventListener('pointerenter', () => s(true)); k.addEventListener('pointerleave', () => s(false)) }
    P.tiapGambar = () => { // label yang bertumpuk digeser ke bawah, lalu ke atas bila melewati batas peta
      const pakai = [], W = titik.clientWidth, batas = titik.clientHeight - $('.catatan-peta').offsetHeight - 36; tampil.map(p => ({ p, o: P.layar(...p.pos) })).sort((a, b) => a.o.y - b.o.y).forEach(({ p, o }) => { const a = tanda[p.id], w = a.lw ||= a.offsetWidth || 90; o.x = Math.min(W - w / 2 - 6, Math.max(w / 2 + 6, o.x)); let y = o.y - 36; for (const q of pakai) if (Math.abs(q.x - o.x) < (q.w + w) / 2 + 4 && Math.abs(q.y - y) < 36) y = q.y + 37; pakai.push({ a, x: o.x, y, w }) })
      for (let i = pakai.length - 1; i >= 0; i--) { const q = pakai[i]; q.y = Math.min(q.y, batas); for (let j = i + 1; j < pakai.length; j++) { const r = pakai[j]; if (Math.abs(r.x - q.x) < (r.w + q.w) / 2 + 4 && q.y > r.y - 37 && q.y <= r.y + 36) q.y = r.y - 37 } }
      pakai.forEach(q => { q.a.style.transform = `translate(${(q.x - q.w / 2).toFixed(1)}px,${Math.max(6, q.y).toFixed(1)}px)` })
    }
    lihat()
  } catch (g) { console.warn(g.message); $('#peta').classList.add('gagal') }
})()
if (matchMedia('(min-width:900px)').matches) mulai()
