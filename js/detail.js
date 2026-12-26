import './kawasan.js'
import { hemat } from './umum.js'
const f = document.querySelector('[data-film]'), t = [...document.querySelectorAll('.ruang button')], G = [...f.children]
const ke = i => f.scrollTo({ left: G[i].offsetLeft - (f.clientWidth - G[i].clientWidth) / 2, behavior: hemat ? 'auto' : 'smooth' })
t.forEach((b, i) => b.addEventListener('click', () => ke(i)))
const kini = () => { const m = f.scrollLeft + f.clientWidth / 2; let i = G.reduce((a, g, j) => Math.abs(g.offsetLeft + g.clientWidth / 2 - m) < Math.abs(G[a].offsetLeft + G[a].clientWidth / 2 - m) ? j : a, 0); if (f.scrollLeft < 8) i = 0; if (f.scrollLeft + f.clientWidth > f.scrollWidth - 8 && f.scrollLeft > 8) i = G.length - 1; t.forEach((b, j) => i === j ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')) }
f.addEventListener('scroll', kini, { passive: true })
let x = null, s = 0
f.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { x = e.clientX; s = f.scrollLeft; f.setPointerCapture(e.pointerId); f.classList.add('tarik') } })
f.addEventListener('pointermove', e => { if (x !== null) f.scrollLeft = s - (e.clientX - x) })
for (const n of ['pointerup', 'pointercancel']) f.addEventListener(n, () => { x = null; f.classList.remove('tarik') })
f.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); f.scrollBy({ left: d * f.clientWidth * .6, behavior: hemat ? 'auto' : 'smooth' }) } })
