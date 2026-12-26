// cicilan anuitas dan pembagian pokok serta bunga tiap tahun
const el = document.querySelector('[data-kpr]'), q = n => el.querySelector(`[name=${n}]`), o = n => el.querySelector(`[data-o=${n}]`), kol = el.querySelector('[data-kolom]')
const rp = v => v >= 1e9 ? `Rp${(v / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 2 })} miliar` : `Rp${(v / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta`
export const cicilan = (P, r, n) => r ? P * r / (1 - (1 + r) ** -n) : P / n
console.assert(Math.round(cicilan(1e9, .01, 120)) === 14347095, 'Rumus cicilan berubah')
let Y = []
const hit = () => {
  const h = q('harga').value * 1e6, dp = h * q('dp').value / 100, n = +q('tenor').value, r = q('bunga').value / 1200, P = h - dp, c = cicilan(P, r, n * 12); let s = P; Y = []
  for (let y = 0; y < n; y++) { let b = 0, p = 0; for (let m = 0; m < 12; m++) { const i = s * r; b += i; p += c - i; s -= c - i } Y.push([p, b, Math.max(0, s)]) }
  o('harga').textContent = rp(h); o('dp').textContent = `${q('dp').value}% atau ${rp(dp)}`; o('tenor').textContent = n + ' tahun'; o('bunga').textContent = (+q('bunga').value).toLocaleString('id-ID') + '%'
  o('cicil').textContent = rp(c) + ' per bulan'; o('ket').textContent = `Meminjam ${rp(P)}, mengembalikan ${rp(c * n * 12)}. Bunganya ${rp(c * n * 12 - P)}.`
  while (kol.children.length < n) kol.append(document.createElement('i')); while (kol.children.length > n) kol.lastChild.remove();
  [...kol.children].forEach((k, i) => { k.style.setProperty('--p', Y[i][0] / (c * 12) * 100 + '%'); k.style.setProperty('--b', Y[i][1] / (c * 12) * 100 + '%') }); kol.setAttribute('aria-label', `Tahun pertama, ${rp(Y[0][1])} dari cicilan adalah bunga. Tahun terakhir tinggal ${rp(Y[n - 1][1])}.`)
}
kol.addEventListener('pointermove', e => { const i = [...kol.children].indexOf(e.target.closest('i')); if (i < 0) return; [...kol.children].forEach((k, j) => k.classList.toggle('ya', i === j)); o('tahun').textContent = `Tahun ke-${i + 1}: pokok ${rp(Y[i][0])}, bunga ${rp(Y[i][1])}, sisa pinjaman ${rp(Y[i][2])}.` })
el.addEventListener('input', hit); hit()
