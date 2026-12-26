import './kawasan.js'
// status buka memakai jam Bandung, bukan jam perangkat
const e = document.querySelector('[data-buka]'), [a, b] = e.dataset.buka.split(',').map(Number), j = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Jakarta' }).format(new Date())
e.textContent = j >= a && j < b ? `Sedang buka, tutup pukul ${b}.00` : `Sedang tutup, buka pukul ${a}.00`
