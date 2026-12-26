// Dipakai semua halaman: menu, kartu foto, simpan, formulir WhatsApp, gulir halus.
import { WA } from './data.js'
const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)]
export const hemat = matchMedia('(prefers-reduced-motion: reduce)').matches
export const akar = document.body.dataset.akar || ''

// kepala halaman
const kepala = $('.kepala'), tMenu = $('.buka-menu')
const cekKepala = () => {
  const y = scrollY, cerita = $('.cerita'), batas = cerita ? cerita.offsetHeight - innerHeight * .9 : 40
  kepala.classList.toggle('padat', y > batas)
}
addEventListener('scroll', cekKepala, { passive: true }); cekKepala()
const menu = b => { document.body.classList.toggle('menu-buka', b); tMenu.setAttribute('aria-expanded', b); tMenu.textContent = b ? 'Tutup' : 'Menu'; $('main').inert = b }
tMenu.addEventListener('click', () => menu(!document.body.classList.contains('menu-buka')))
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-buka')) { menu(false); tMenu.focus() } })
matchMedia('(min-width:900px)').addEventListener('change', () => menu(false))

// gulir halus
export let lenis = null
if (!hemat) import('lenis').then(({ default: Lenis }) => {
  lenis = new Lenis({ lerp: .11, anchors: { offset: -80 }, autoRaf: true, prevent: n => n.closest?.('.lain, .hasil-peta') })
  document.dispatchEvent(new CustomEvent('gulir-siap', { detail: lenis }))
}).catch(() => {})

// foto kartu: kursor berpindah ruang, jari menggeser
$$('[data-geser]').forEach(g => {
  const n = g.children.length; if (n < 2) return
  const b = document.createElement('div'); b.className = 'garis-foto'; b.innerHTML = '<i></i>'.repeat(n); g.after(b)
  const tanda = i => [...b.children].forEach((c, j) => c.classList.toggle('ya', i === j)); tanda(0)
  const kartu = g.closest('.kartu')
  kartu.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = g.getBoundingClientRect(); if (e.clientY > r.bottom) return; const i = Math.min(n - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * n))); g.classList.add('dekat'); g.scrollLeft = i * g.clientWidth; tanda(i) })
  kartu.addEventListener('pointerleave', () => { if (g.classList.contains('dekat')) { g.scrollLeft = 0; tanda(0); g.classList.remove('dekat') } })
  g.addEventListener('scroll', () => tanda(Math.round(g.scrollLeft / g.clientWidth)), { passive: true })
  g.addEventListener('click', () => $('h3 a', kartu)?.click())
})

// simpan
const KUNCI = 'ruas-simpan'
export const tersimpan = () => { try { return JSON.parse(localStorage.getItem(KUNCI)) || [] } catch { return [] } }
const tandai = () => { const s = tersimpan(); $$('[data-simpan]').forEach(b => { const y = s.includes(b.dataset.simpan); b.setAttribute('aria-pressed', y); if (b.classList.contains('simpan-teks')) b.textContent = y ? 'Tersimpan, ketuk untuk melepas' : 'Simpan properti ini' }) }
document.addEventListener('click', e => { const b = e.target.closest('[data-simpan]'); if (!b) return; const s = new Set(tersimpan()), i = b.dataset.simpan; s.has(i) ? s.delete(i) : s.add(i); try { localStorage.setItem(KUNCI, JSON.stringify([...s])) } catch {} tandai(); document.dispatchEvent(new Event('simpan-berubah')) })
tandai()

// formulir menyusun pesan WhatsApp
$$('[data-hari-ini]').forEach(i => { const d = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10); i.min = d })
$$('form[data-wa]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault()
  const t = [f.dataset.wa, ...[...new FormData(f)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n')
  open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, '_blank', 'noopener')
}))

// grafik digambar saat terlihat
const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lihat'); io.unobserve(e.target) } }), { threshold: .15 })
$$('.grafik, .kaki').forEach(g => io.observe(g))

// balok agen tumbuh dari permukaan laut
const balok = $('.balok')
if (balok && !hemat) import('gsap').then(async ({ default: gsap }) => {
  const { ScrollTrigger } = await import('gsap/ScrollTrigger'); gsap.registerPlugin(ScrollTrigger)
  gsap.fromTo($$('.tiang', balok), { '--naik': 0 }, { '--naik': 1, stagger: .06, ease: 'none', scrollTrigger: { trigger: balok, start: 'top 85%', end: 'top 40%', scrub: .6 } })
})
