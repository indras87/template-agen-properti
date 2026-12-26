// Peta satu kawasan, berputar pelan mengikuti gulir. Dipakai halaman kawasan, detail, dan kontak.
// Rumah hanya ditaruh di ruang kosong yang diukur dari layar, jadi tidak menabrak judul, menu, atau papan.
import { kawasan } from './data.js'
import { akar, hemat } from './umum.js'

const el = document.querySelector('#peta')
const jepit = v => Math.min(1, Math.max(0, v))
const pantul = t => t <= 0 ? 0 : 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2

if (el) (async () => {
  const id = el.dataset.kw, T = kawasan[id].titik, satu = el.dataset.x ? [+el.dataset.x, +el.dataset.y] : null, wadah = el.parentElement, $ = s => wadah.querySelector(s)
  try {
    const { buatPeta, halus } = await import('./peta.js'), P = await buatPeta(el, { akar, muat: [id], intro: false })
    P.warna(id)
    const R = [...document.querySelectorAll('.kaw-muka .rumah')].map(e => { const i = e.querySelector('img'); return { e, x: +e.dataset.x, y: +e.dataset.y, r: i.getAttribute('width') / i.getAttribute('height') } })
    if (satu) {
      const m = document.createElement('div'), n = el.dataset.potong; m.className = 'berdiri'
      m.innerHTML = `<div class="rumah">${n ? `<i class="alas"></i><img src="${akar}foto/${n}.webp" alt=""><img class="sketsa" src="${akar}foto/${n.replace('potong', 'sketsa')}.webp" alt="">` : '<svg class="jarum" viewBox="0 0 40 56" width="52"><path d="M20 55 5 30a18 18 0 1 1 30 0z" fill="var(--marka)" stroke="var(--tinta)" stroke-width="3"/><circle cx="20" cy="19" r="6" fill="var(--tinta)"/></svg>'}</div>`
      el.after(m); const e = m.firstChild, i = e.querySelector('img, svg')
      if (!n) i.style.cssText = 'position:absolute;left:-26px;bottom:0;width:52px;max-width:none'
      else { await i.decode().catch(() => {}); e.querySelector('.alas').style.cssText = `aspect-ratio:${i.naturalWidth}/${i.naturalHeight};-webkit-mask-image:url(${i.src});mask-image:url(${i.src})` }
      R.push({ e, x: satu[0], y: satu[1], r: n ? i.naturalWidth / i.naturalHeight : .71, jarum: !n })
    }

    // ruang kosong di layar, dalam koordinat wadah
    const ruang = () => {
      const W = wadah.clientWidth, H = wadah.clientHeight, papan = $('.papan'), judul = $('.kaw-judul h1'), kotak = $('.kontak-kotak')
      if (papan) { const kiri = { l: 20, r: papan.offsetLeft - 28, t: 90, b: H - 40 }, atas = { l: 16, r: W - 16, t: 24, b: papan.offsetTop - 18 }, luas = a => Math.max(0, a.r - a.l) * Math.max(0, a.b - a.t); return luas(kiri) > luas(atas) ? kiri : atas }
      if (kotak) return kotak.offsetWidth < W * .7 ? { l: kotak.offsetLeft + kotak.offsetWidth, r: W, t: 110, b: H } : { l: 0, r: W, t: 60, b: kotak.offsetTop }
      const atas = 118, bawah = $('.kaw-judul').offsetTop - 14
      if (bawah - atas >= 200) return { l: 14, r: W - 14, t: atas, b: bawah }
      const g = document.createRange(); const kanan = Math.max(...[judul, judul.nextElementSibling].flatMap(e => { g.selectNodeContents(e); return [...g.getClientRects()].map(q => q.right) })) // layar pendek: di sebelah kanan judul
      return { l: kanan + 24, r: W - 14, t: atas, b: H - 16 }
    }

    let arah = -24, putar = 46, tampil = R
    const susun = () => {
      const W = el.clientWidth, H = el.clientHeight, a = ruang(), lb = a.r - a.l, tg = a.b - a.t, label = r => satu ? 0 : (r.e.querySelector('.plang')?.offsetHeight || 44) + 20
      tampil = R; R.forEach(r => { r.e.style.visibility = 'hidden' }); wadah.style.setProperty('--pw', Math.min(272, R.length > 1 && lb >= 560 ? lb / 2 - 20 : lb) + 'px')
      const pusatkan = (cx, cy) => P.geser(cx / W - .5, cy / H - .5)
      if (R.length && (lb < 130 || tg < 90)) { tampil = []; Object.assign(P.K, { x: R[0].x, y: R[0].y, jarak: 15, turun: 33 }); return pusatkan(W / 2, H / 2) } // benar-benar sempit: peta saja
      if (!R.length) { Object.assign(P.K, { x: T[0], y: T[1], jarak: W < 700 ? 17 : 14, turun: 33 }); arah = -24; putar = 46; return pusatkan((a.l + a.r) / 2, (a.t + a.b) / 2) }
      const sejajar = R.length > 1 && lb >= 560, tumpuk = R.length > 1 && !sejajar && tg >= 400
      if (R.length > 1 && !sejajar && !tumpuk) tampil = R.slice(0, 1) // tidak cukup ruang untuk dua, sisanya ada di daftar bawah
      if (tampil.length === 1) {
        const r = tampil[0], h = r.jarum ? 74 : Math.min(tg - label(r), lb * (satu ? .82 : .7) / r.r, satu ? 330 : 300); r.L = h * r.r; arah = -24; putar = 46
        Object.assign(P.K, { x: r.x, y: r.y, jarak: W < 700 ? 15 : 14, turun: 33 }); return pusatkan((a.l + a.r) / 2, a.t + label(r) + h + Math.max(0, tg - label(r) - h) / 2)
      }
      // dua rumah: arah kamera dan jarak dicari supaya jaraknya di layar pas
      const [p, q] = tampil, lg = Math.max(label(p), label(q)), dx = q.x - p.x, dz = p.y - q.y
      arah = sejajar ? Math.atan2(-dz, dx) * 180 / Math.PI : Math.atan2(dx, dz) * 180 / Math.PI; if (arah > 90) arah -= 180; if (arah < -90) arah += 180
      putar = sejajar ? 12 : 8
      const h = sejajar ? Math.min(tg - lg - 6, 290) : Math.min((tg - lg * 2 - 18) / 2, 210), mau = sejajar ? Math.min(lb / 2, 620) : h + lg + 16
      Object.assign(P.K, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, turun: 33, arah }); P.geser(0, 0)
      let u, v; for (let j = 5; j < 140; j *= 1.03) { P.K.jarak = j; P.pasang(); u = P.layar(p.x, p.y); v = P.layar(q.x, q.y); if ((sejajar ? Math.abs(u.x - v.x) : Math.abs(u.y - v.y)) <= mau) break }
      const lebar = sejajar ? Math.min(Math.abs(u.x - v.x), lb / 2) - 26 : lb * .8; tampil.forEach(r => { r.L = Math.min(h * r.r, lebar) })
      const tinggi = Math.max(...tampil.map(r => r.L / r.r)), dasar = sejajar ? a.t + lg + tinggi + Math.max(0, tg - lg - tinggi) / 2 : a.t + lg + tinggi + (h + lg + 16) / 2 + Math.max(0, tg - 2 * (lg + tinggi) - 16) / 2
      pusatkan((a.l + a.r) / 2 + (W / 2 - (u.x + v.x) / 2), dasar + (H / 2 - (u.y + v.y) / 2))
    }

    let mulai = performance.now(), terlihat = Infinity // sketsa mulai terisi setelah petanya benar-benar terlihat
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { terlihat = performance.now(); if (satu) mulai = terlihat; o.disconnect() } }, { threshold: .35 }).observe(el)
    P.tiapGambar = () => {
      const kini = performance.now(), b = el.getBoundingClientRect(), g = (innerHeight - b.bottom) / (innerHeight + b.height)
      P.naik(id, hemat ? 1 : jepit((kini - mulai) / 1700)); P.K.arah = arah + (hemat ? 0 : g * putar)
      const t = pantul(hemat ? 1 : jepit((kini - mulai - 700) / 600))
      tampil.forEach((r, i) => { const o = P.layar(r.x, r.y), isi = hemat ? 1 : halus(jepit((kini - terlihat - 1500 - i * 250) / 1100)); r.e.style.cssText = `visibility:visible;transform:translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px);z-index:${Math.max(1, Math.round(o.y))};--lb:${r.L.toFixed(0)}px;--tb:${(r.L / r.r).toFixed(0)}px;--tegak:${t.toFixed(3)};--pl:1;--isi:${isi.toFixed(3)}` })
    }
    susun(); new ResizeObserver(() => { susun(); P.segarkan() }).observe(wadah); document.fonts?.ready.then(() => { susun(); P.segarkan() })
  } catch (g) { console.warn(g.message); el.classList.add('gagal') }
})()
