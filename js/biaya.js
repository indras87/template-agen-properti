// Jalan uang: harga mengalir dari pembeli ke penjual, tiap biaya keluar lewat jalurnya sendiri.
import { hemat } from './umum.js'
const rp = v => 'Rp' + Math.round(v).toLocaleString('id-ID')
const pendek = v => v >= 1e9 ? `Rp${(v / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 2 })} miliar` : v >= 1e6 ? `Rp${(v / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta` : rp(v)

export function rinci({ harga, pertama = true, komisi = 3, tanah = .6 }) { // rupiah
  const h = harga, ppat = h * (h <= 5e8 ? .01 : h <= 1e9 ? .0075 : h <= 2.5e9 ? .005 : .0025)
  const bphtb = Math.max(0, h - (pertama ? 8e7 : 0)) * .05, balik = h * tanah / 1000 + 5e4 + 5e4 // termasuk cek sertifikat
  const pph = h * .025, kom = h * komisi / 100
  return { bphtb, ppat, balik, pph, kom, total: h + bphtb + ppat + balik, terima: h - pph - kom }
}
console.assert(rinci({ harga: 15e8 }).bphtb === 71e6 && rinci({ harga: 15e8 }).ppat === 75e5, 'Rumus biaya berubah')

document.querySelectorAll('[data-biaya]').forEach(el => {
  const q = n => el.querySelector(`[name=${n}]`), jl = el.querySelector('[data-jalan]'), o = n => el.querySelector(`[data-o=${n}]`)
  let tegak = null, bagian = {}
  // titik (sepanjang, melintang) -> layar; di ponsel jalannya menurun
  const bangun = () => {
    tegak = innerWidth < 900
    const T = (s, m) => tegak ? `${100 + m},${s}` : `${s},${170 + m}`, W = tegak ? 390 : 1400, H = tegak ? 1010 : 400, UJ = tegak ? 900 : 1290
    const keluar = tegak ? [['bphtb', 150, 'BPHTB'], ['ppat', 270, 'Honor PPAT'], ['balik', 390, 'Balik nama dan cek'], ['pph', 590, 'PPh penjual'], ['kom', 710, 'Komisi agen']] : [['bphtb', 230, 'BPHTB'], ['ppat', 430, 'Honor PPAT'], ['balik', 610, 'Balik nama dan cek'], ['pph', 880, 'PPh penjual'], ['kom', 1070, 'Komisi agen']]
    jl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Aliran uang jual beli rumah">
      ${keluar.map(([k, s]) => { const d = `M${T(s - 10, 20)} C${T(s + 40, 20)} ${T(s + (tegak ? 34 : 46), 60)} ${T(s + (tegak ? 36 : 48), tegak ? 118 : 128)}`; return `<path data-k="${k}" d="${d}" fill="none" stroke="var(--tinta)"/><path d="${d}" fill="none" stroke="var(--marka)" stroke-width="2" stroke-dasharray="7 8" data-g="${k}"/>` }).join('')}
      <path d="M${T(0, 0)} L${T(UJ, 0)}" stroke="var(--tinta)" stroke-width="86" fill="none"/><path d="M${T(0, 0)} L${T(UJ, 0)}" stroke="var(--marka)" stroke-width="5" stroke-dasharray="34 26" fill="none"/>
      <path d="M${T(UJ, -62)} L${T(UJ + (tegak ? 62 : 86), 0)} L${T(UJ, 62)} Z" fill="var(--tinta)"/>
      ${hemat ? '' : [0, 1, 2, 3, 4].map(i => `<rect x="-17" y="-8" width="34" height="16" rx="5" fill="#fff"><animateMotion dur="7s" begin="${-i * 1.4}s" repeatCount="indefinite" rotate="auto" path="M${T(0, 22)} L${T(UJ, 22)}"/></rect>`).join('')}
      ${tegak ? `<text x="160" y="28">Pembeli menyiapkan</text><text x="160" y="66" class="bs" data-t="total"></text><text x="160" y="500">Harga rumah</text><text x="160" y="528" class="nl" data-t="harga"></text><text x="160" y="855">Penjual menerima</text><text x="160" y="893" class="bs" data-t="terima"></text>`
        : `<text x="0" y="58">Pembeli menyiapkan</text><text x="0" y="98" class="bs" data-t="total"></text><text x="725" y="70" text-anchor="middle">Harga rumah</text><text x="725" y="98" class="nl" text-anchor="middle" data-t="harga"></text><text x="1395" y="58" text-anchor="end">Penjual menerima</text><text x="1395" y="98" class="bs" text-anchor="end" data-t="terima"></text>`}
      ${keluar.map(([k, s, n]) => tegak ? `<text x="236" y="${s + 34}">${n}</text><text x="236" y="${s + 58}" class="nl" data-t="${k}"></text>` : `<text x="${s + 48}" y="330" text-anchor="middle">${n}</text><text x="${s + 48}" y="356" class="nl" text-anchor="middle" data-t="${k}"></text>`).join('')}</svg>`
    bagian = Object.fromEntries([...jl.querySelectorAll('[data-t]')].map(t => [t.dataset.t, t])); hitung()
  }
  const hitung = () => {
    const h = +q('harga').value * 1e6, r = { harga: h, ...rinci({ harga: h, pertama: q('pertama').checked, komisi: +q('komisi').value }) }
    o('harga').textContent = pendek(h); o('komisi').textContent = (+q('komisi').value).toLocaleString('id-ID') + '%'
    for (const k in bagian) bagian[k].textContent = pendek(r[k])
    jl.querySelectorAll('[data-k]').forEach(p => p.setAttribute('stroke-width', Math.max(3, r[p.dataset.k] / h * 86 * 4).toFixed(1)))
    jl.querySelectorAll('[data-g]').forEach(p => p.style.opacity = r[p.dataset.g] / h > .012 ? 1 : 0)
    jl.querySelector('svg').setAttribute('aria-label', `Pembeli menyiapkan ${pendek(r.total)}: harga ${pendek(h)}, BPHTB ${pendek(r.bphtb)}, honor PPAT ${pendek(r.ppat)}, balik nama ${pendek(r.balik)}. Penjual menerima ${pendek(r.terima)} setelah PPh ${pendek(r.pph)} dan komisi ${pendek(r.kom)}.`)
  }
  el.addEventListener('input', hitung); bangun()
  addEventListener('resize', () => { if ((innerWidth < 900) !== tegak) bangun() })
})
