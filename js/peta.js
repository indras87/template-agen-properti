// Peta 3D Bandung dari data OpenStreetMap dan ketinggian tanah asli.
// Dipakai homepage (cerita kota), daftar properti, halaman kawasan, dan detail.
import * as T from 'three'
import { warna as W, kawasan as DK } from './data.js'

const SK = 0.01            // 1 satuan = 100 meter
const TINGGI = 2.4         // ketinggian tanah dilebihkan supaya lereng terbaca
const LEBAR = [30, 24, 18, 13, 10] // meter: tol, arteri, utama, kolektor, lokal
const PIKSEL = [2.6, 2.1, 1.7, 1.25, .8] // tebal minimum di layar

const campur = (a, b, t) => a + (b - a) * t
const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const halus = t => t * t * (3 - 2 * t)

// Palet peta: warna kota dari `warna`, lalu satu warna per kawasan (alat/data.mjs).
export const PALET = {
  kota: { dasar: W.bidang, jalan: W.tinta, garis: W.kontur, cahaya: W.marka },
  malam: { dasar: W.tinta, jalan: '#FFFFFF', garis: '#0A1826', cahaya: W.marka }, // singgahan dari kota terang ke kawasan gelap
  ...Object.fromEntries(Object.entries(DK).map(([id, k]) => [id, { dasar: k.warna, jalan: '#FFFFFF', garis: k.gelap, cahaya: W.marka }])),
}
for (const p of Object.values(PALET)) for (const k in p) p[k] = new T.Color(p[k])

const buka = p => { const o = []; let x = 0, y = 0; for (let i = 0; i < p.length; i += 2) o.push([x += p[i], y += p[i + 1]]); return o }

export async function buatPeta(wadah, { akar = '', muat = ['braga', 'buahbatu', 'dago', 'setiabudi', 'parahyangan'], intro = true } = {}) {
  const U = await fetch(akar + 'data/peta/utama.json').then(r => { if (!r.ok) throw Error('Data peta gagal dimuat'); return r.json() })
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  R.setPixelRatio(Math.min(devicePixelRatio, 2))
  R.outputColorSpace = T.LinearSRGBColorSpace // warna dipakai apa adanya, sama dengan CSS
  T.ColorManagement.enabled = false
  for (const p of Object.values(PALET)) for (const k in p) if (!p[k].datar) { p[k].convertLinearToSRGB(); p[k].datar = true }
  R.domElement.setAttribute('aria-hidden', 'true')
  wadah.append(R.domElement)

  const layar = new T.Scene(), kam = new T.PerspectiveCamera(32, 1, 1, 900)
  const D = U.dem
  const tinggi = (x, y) => { // meter -> satuan
    const u = jepit((x - D.x0) / (D.x1 - D.x0)) * (D.w - 1), v = jepit((D.y1 - y) / (D.y1 - D.y0)) * (D.h - 1)
    const i = Math.min(D.w - 2, u | 0), j = Math.min(D.h - 2, v | 0), a = u - i, b = v - j, z = D.z, k = j * D.w + i
    return (campur(campur(z[k], z[k + 1], a), campur(z[k + D.w], z[k + D.w + 1], a), b) - 640) * SK * TINGGI
  }

  const u = { // uniform bersama
    uDasar: { value: PALET.kota.dasar.clone() }, uJalan: { value: PALET.kota.jalan.clone() },
    uGaris: { value: PALET.kota.garis.clone() }, uCahaya: { value: PALET.kota.cahaya.clone() },
    uBuka: { value: intro ? 0 : 400 }, uT: { value: 0 }, uPx: { value: .001 }, uKabut: { value: new T.Vector2(300, 700) },
  }
  const kabut = `float kb = smoothstep(uKabut.x, uKabut.y, vZ);`

  // --- tanah: warna datar, garis kontur tiap 25 m, sedikit bayangan lereng
  {
    const g = new T.PlaneGeometry(1, 1, D.w - 1, D.h - 1), P = g.attributes.position, al = new Float32Array(P.count), tp = new Float32Array(P.count)
    for (let j = 0, k = 0; j < D.h; j++) for (let i = 0; i < D.w; i++, k++) {
      const x = campur(D.x0, D.x1, i / (D.w - 1)), y = campur(D.y1, D.y0, j / (D.h - 1))
      P.setXYZ(k, x * SK, (D.z[k] - 640) * SK * TINGGI - .05, -y * SK); al[k] = D.z[k]; tp[k] = jepit(Math.min(i, j, D.w - 1 - i, D.h - 1 - j) / 9)
    }
    g.setAttribute('aAlt', new T.BufferAttribute(al, 1)); g.setAttribute('aTepi', new T.BufferAttribute(tp, 1)); g.computeVertexNormals()
    layar.add(new T.Mesh(g, new T.ShaderMaterial({ uniforms: u,
      vertexShader: `attribute float aAlt,aTepi; varying float vA, vZ, vE; varying vec3 vN; varying vec2 vP;
        void main(){ vA=aAlt; vE=aTepi; vN=normal; vP=position.xz; vec4 m=modelViewMatrix*vec4(position,1.); vZ=-m.z; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec3 uDasar,uGaris; uniform vec2 uKabut; uniform float uBuka; varying float vA,vZ,vE; varying vec3 vN; varying vec2 vP;
        float gr(float s){ float f=vA/s; return 1.-smoothstep(0.,1.2,abs(fract(f-.5)-.5)/fwidth(f)); }
        void main(){ ${kabut} vec3 n=normalize(vN); float sh=dot(n,normalize(vec3(-.5,.8,.35)))-.8;
          vec3 c=uDasar*(1.+clamp(sh*1.1,-.2,.1));
          float muncul=smoothstep(uBuka+30.,uBuka,length(vP-vec2(49.,14.)));
          c=mix(c,uGaris,max(gr(25.)*.34,gr(100.)*.62)*muncul*(1.-smoothstep(uKabut.x*.8,uKabut.y*.75,vZ)));
          float hx=(vP.x+vP.y*.9+vN.x*.6)/1.15, fw=fwidth(hx), hl=1.-smoothstep(.16,.16+fw*1.4,abs(fract(hx)-.5)*2.*.5);
          c=mix(c,uGaris,hl*smoothstep(-.015,-.11,sh)*.85*muncul*smoothstep(.75,.3,fw)*smoothstep(.012,.05,fw));
          gl_FragColor=vec4(mix(uDasar,c,(1.-kb)*vE),1.); }`,
      extensions: { derivatives: true } })))
  }

  // --- pita jalan yang tebal minimumnya dijaga dalam piksel
  const matPita = (lebar, px, o = {}) => new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide,
    uniforms: { ...u, uL: { value: lebar * SK }, uMin: { value: px }, uKuat: { value: o.kuat ?? 1 }, uLalu: { value: o.lalu ?? 0 }, uSampai: { value: o.sampai ?? 1e9 }, uTepi: { value: o.tepi ?? 0 }, uW: o.warna ? { value: new T.Color(o.warna) } : u.uJalan, uMuncul: o.muncul || { value: 1 } },
    vertexShader: `attribute vec2 aN; attribute float aS,aL,aD; uniform float uL,uMin,uPx; varying float vL,vD,vZ,vS;
      void main(){ vL=aL; vD=aD; vS=aS; vec4 m=modelViewMatrix*vec4(position,1.); vZ=-m.z; vec3 p=position;
        p.xz+=aN*aS*.5*max(uL,uMin*vZ*uPx); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `uniform vec3 uW,uCahaya,uDasar; uniform float uBuka,uT,uKuat,uLalu,uSampai,uTepi,uMuncul; uniform vec2 uKabut; varying float vL,vD,vZ,vS;
      void main(){ if(vL>uSampai) discard; ${kabut} float a=uKuat*(1.-kb);
        if(uTepi>0.) a*=(1.-smoothstep(.6,1.,vD))*uMuncul; else a*=smoothstep(uBuka,uBuka-6.,vD);
        vec3 c=uW; if(uLalu>0.){ float f=fract(vL/9.-uT*uLalu*(vS>0.?1.:-1.)*.16+floor(vL/9.)*.0); c=mix(c,uCahaya,step(.93,f)*step(.08,abs(vS))); }
        gl_FragColor=vec4(c,a); }` })
  const pita = (garis, mat, urutan, { pusat, jari, naik = 0 } = {}) => {
    const p = [], n = [], s = [], l = [], d = [], ix = []
    for (const g of garis) {
      const q = []; g.forEach((a, i) => { if (i) { const b = g[i - 1], L = Math.hypot(a[0] - b[0], a[1] - b[1]), k = Math.ceil(L / 350); for (let t = 1; t < k; t++) q.push([campur(b[0], a[0], t / k), campur(b[1], a[1], t / k)]) } q.push(a) })
      if (q.length < 2) continue
      let L = 0
      for (let i = 0; i < q.length; i++) {
        const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], c = q[i]
        let dx = b[0] - a[0], dy = b[1] - a[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m
        let mk = 1; if (i && i < q.length - 1) { const e = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; mk = 1 / Math.max(.6, (dx * (c[0] - a[0]) + dy * (c[1] - a[1])) / e) ; L += e * SK } else if (i) L += Math.hypot(c[0] - a[0], c[1] - a[1]) * SK
        const h = tinggi(c[0], c[1]) + naik, dj = pusat ? Math.hypot(c[0] - pusat[0], c[1] - pusat[1]) / jari : Math.hypot(c[0] * SK - 49, -c[1] * SK - 14), k = p.length / 3
        for (const e of [1, -1]) { p.push(c[0] * SK, h, -c[1] * SK); n.push(dy * mk, dx * mk); s.push(e); l.push(L); d.push(dj) }
        if (i) ix.push(k - 2, k - 1, k, k - 1, k + 1, k)
      }
    }
    const g = new T.BufferGeometry(), F = (a, k) => new T.Float32BufferAttribute(a, k)
    g.setAttribute('position', F(p, 3)); g.setAttribute('aN', F(n, 2)); g.setAttribute('aS', F(s, 1)); g.setAttribute('aL', F(l, 1)); g.setAttribute('aD', F(d, 1)); g.setIndex(ix)
    const m = new T.Mesh(g, mat); m.renderOrder = urutan; m.frustumCulled = false; layar.add(m); return m
  }
  const datar = (daftar, warna, kuat, urutan) => { // danau, taman
    const p = [], ix = []
    for (const a of daftar) { const q = buka(a), k = p.length / 3; for (const c of q) p.push(c[0] * SK, tinggi(c[0], c[1]), -c[1] * SK)
      for (const t of T.ShapeUtils.triangulateShape(q.map(c => new T.Vector2(c[0], c[1])), [])) ix.push(k + t[0], k + t[1], k + t[2]) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix)
    const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, uniforms: { ...u, uW: { value: new T.Color(warna) }, uK: { value: kuat } },
      vertexShader: `varying float vZ; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); vZ=-m.z; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec3 uW; uniform float uK,uBuka; uniform vec2 uKabut; varying float vZ; void main(){ ${kabut} gl_FragColor=vec4(uW,uK*(1.-kb)*smoothstep(40.,120.,uBuka)); }` }))
    m.renderOrder = urutan; layar.add(m); return m
  }
  datar(U.air, '#FFFFFF', .5, 1)
  pita(U.sungai.map(buka), matPita(14, 1, { warna: '#FFFFFF', kuat: .55 }), 2)
  pita(U.rel.map(buka), matPita(6, .8, { kuat: .5 }), 3)
  for (let i = 4; i >= 0; i--) pita(U.jalan[i].map(buka), matPita(LEBAR[i], PIKSEL[i], { kuat: [1, 1, .95, .8, .55][i], lalu: [1, .8, .6, 0, 0][i] }), 8 - i)

  // --- garis rute agen, digambar sepanjang cerita
  const jalur = U.rute.map(r => buka(r.p)), satu = jalur.flat(), bayang = matPita(60, 9, { warna: W.tinta, sampai: 0 }), isi = matPita(38, 5.5, { warna: W.marka, sampai: 0 })
  const mRute = [pita([satu], bayang, 20), pita([satu], isi, 21)]
  const pj = []; { let L = 0; jalur.forEach(g => { pj.push(L); for (let i = 1; i < g.length; i++) L += Math.hypot(g[i][0] - g[i - 1][0], g[i][1] - g[i - 1][1]) * SK }); pj.push(L) }

  // --- kawasan: jalan kecil, taman, dan bangunan yang tumbuh saat didekati
  const kawasan = {}
  const muatKawasan = async id => {
    const K = await fetch(akar + `data/peta/${id}.json`).then(r => r.json()), pusat = U.titik[id], muncul = { value: 0 }
    pita(K.jalan.map(buka), matPita(6.5, .7, { kuat: .75, tepi: 1, muncul }), 9, { pusat, jari: 1500 })
    const p = [], h = [], at = [], jr = [], nm = [], ix = []
    const v = (x, y, b, t, tg, j, nx, ny, nz) => { p.push(x * SK, b, -y * SK); at.push(t); h.push(tg); jr.push(j); nm.push(nx, ny, nz); return p.length / 3 - 1 }
    for (const b of K.bangunan) {
      const q = buka(b.slice(1)), tg = b[0] * SK * 1.7; let mx = 0, my = 0, A = 0
      q.forEach((c, i) => { const e = q[(i + 1) % q.length]; mx += c[0]; my += c[1]; A += c[0] * e[1] - e[0] * c[1] }); mx /= q.length; my /= q.length
      if (A < 0) q.reverse()
      const j = Math.hypot(mx - pusat[0], my - pusat[1]) / 620, bs = tinggi(mx, my) - .03
      q.forEach((c, i) => { const e = q[(i + 1) % q.length], dx = e[0] - c[0], dy = e[1] - c[1], m = Math.hypot(dx, dy) || 1, nx = dy / m, nz = dx / m
        const a = v(c[0], c[1], bs, 0, tg, j, nx, 0, nz); v(e[0], e[1], bs, 0, tg, j, nx, 0, nz); v(e[0], e[1], bs, 1, tg, j, nx, 0, nz); v(c[0], c[1], bs, 1, tg, j, nx, 0, nz); ix.push(a, a + 1, a + 2, a, a + 2, a + 3) })
      const k = p.length / 3; q.forEach(c => v(c[0], c[1], bs, 1, tg, j, 0, 1, 0))
      for (const t of T.ShapeUtils.triangulateShape(q.map(c => new T.Vector2(c[0], c[1])), [])) ix.push(k + t[0], k + t[1], k + t[2])
    }
    const g = new T.BufferGeometry(), F = (a, n) => new T.Float32BufferAttribute(a, n)
    g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(nm, 3)); g.setAttribute('aT', F(at, 1)); g.setAttribute('aH', F(h, 1)); g.setAttribute('aJ', F(jr, 1)); g.setIndex(ix)
    const m = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, uniforms: { ...u, uNaik: muncul },
      vertexShader: `attribute float aT,aH,aJ; uniform float uNaik; varying vec3 vN,vQ; varying float vT,vJ,vZ,vM;
        void main(){ float n=clamp(uNaik*1.9-aJ*.9,0.,1.); n=1.-pow(1.-n,3.); vM=n; vN=normal; vT=aT; vJ=aJ; vec3 q=position; q.y+=aT*aH*n*(1.-smoothstep(.75,1.,aJ)*.8); vQ=q;
          vec4 m=modelViewMatrix*vec4(q,1.); vZ=-m.z; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec3 uDasar,uGaris; uniform vec2 uKabut; varying vec3 vN,vQ; varying float vT,vJ,vZ,vM;
        void main(){ ${kabut} float a=smoothstep(0.,.12,vM)*(1.-smoothstep(.8,1.,vJ)); if(a<.02) discard;
          float s=dot(vN,normalize(vec3(-.55,0.,.6)))*.5+.5; vec3 atap=mix(uDasar,vec3(1.),.42), dinding=mix(uGaris*.85,uDasar,.12+s*.8);
          vec3 c=mix(dinding*(.82+.18*vT),atap,step(.5,vN.y));
          float hx=(vQ.y*1.25+(vQ.x-vQ.z)*.9)*15., fw=fwidth(hx), hl=1.-smoothstep(.13,.13+fw,abs(fract(hx)-.5));
          c=mix(c,mix(uDasar,vec3(1.),.62),hl*step(vN.y,.5)*(1.-smoothstep(.45,.8,s))*smoothstep(.9,.35,fw)*.8); gl_FragColor=vec4(mix(c,uDasar,kb),a); }` }))
    m.renderOrder = 12; m.visible = false; layar.add(m)
    // garis tepi atap, seperti gambar aksonometri
    const lp = [], lh = [], lj = []
    for (const b of K.bangunan) { const q = buka(b.slice(1)); let mx = 0, my = 0; q.forEach(c => { mx += c[0]; my += c[1] }); mx /= q.length; my /= q.length; const bs = tinggi(mx, my) - .03, j = Math.hypot(mx - pusat[0], my - pusat[1]) / 620
      q.forEach((c, i) => { for (const e of [c, q[(i + 1) % q.length]]) { lp.push(e[0] * SK, bs + .004, -e[1] * SK); lh.push(b[0] * SK * 1.7); lj.push(j) } }) }
    const gl = new T.BufferGeometry(); gl.setAttribute('position', F(lp, 3)); gl.setAttribute('aH', F(lh, 1)); gl.setAttribute('aJ', F(lj, 1))
    const ml = new T.LineSegments(gl, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...u, uNaik: muncul },
      vertexShader: `attribute float aH,aJ; uniform float uNaik; varying float vJ,vZ,vM; void main(){ float n=clamp(uNaik*1.9-aJ*.9,0.,1.); n=1.-pow(1.-n,3.); vM=n; vJ=aJ; vec3 q=position; q.y+=aH*n*(1.-smoothstep(.75,1.,aJ)*.8); vec4 m=modelViewMatrix*vec4(q,1.); vZ=-m.z; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec2 uKabut; varying float vJ,vZ,vM; void main(){ ${kabut} gl_FragColor=vec4(1.,1.,1.,.75*(1.-kb)*smoothstep(0.,.3,vM)*(1.-smoothstep(.7,.95,vJ))); }` }))
    ml.renderOrder = 13; ml.frustumCulled = false; m.add(ml); kawasan[id] = { muncul, m }
  }
  const siapKawasan = Promise.all(muat.map(muatKawasan))

  // --- kamera: titik bidik (meter), jarak (satuan), sudut turun, arah
  const K = { x: 1500, y: 600, jarak: 330, turun: 50, arah: 0, gx: 0, gy: 0 }, vp = new T.Vector3()
  let LB = 1, H = 1, geser = [0, 0], perlu = true
  const pasang = () => {
    const t = K.turun * Math.PI / 180, a = K.arah * Math.PI / 180, bx = K.x * SK, bz = -K.y * SK, by = tinggi(K.x, K.y)
    kam.position.set(bx + Math.sin(a) * Math.cos(t) * K.jarak, by + Math.sin(t) * K.jarak, bz + Math.cos(a) * Math.cos(t) * K.jarak)
    kam.lookAt(bx, by, bz)
    kam.near = Math.max(.5, K.jarak * .08); kam.far = K.jarak * 4 + 60
    kam.setViewOffset(LB, H, -geser[0] * LB, -geser[1] * H, LB, H); kam.updateMatrixWorld()
    u.uKabut.value.set(K.jarak * 1.35, K.jarak * 2.3); u.uPx.value = 2 * Math.tan(kam.fov * Math.PI / 360) / H
  }
  const ukur = () => { LB = wadah.clientWidth || 1; H = wadah.clientHeight || 1; R.setSize(LB, H); kam.aspect = LB / H; pasang(); perlu = true }
  new ResizeObserver(ukur).observe(wadah); ukur()

  let tampak = true, t0 = performance.now(), sblm = null
  new IntersectionObserver(e => { tampak = e[0].isIntersecting }).observe(wadah)
  const hemat = matchMedia('(prefers-reduced-motion: reduce)').matches
  const gambar = () => { pasang(); R.setClearColor(u.uDasar.value, 1); sblm?.(); R.render(layar, kam); perlu = false }
  R.setAnimationLoop(t => { if (!tampak || document.hidden) return; if (hemat && !perlu) return; u.uT.value = hemat ? 0 : (t - t0) / 1000; gambar() })

  const api = {
    U, K, kawasan, siapKawasan, tinggi, pasang,
    set tiapGambar(f) { sblm = f },
    segarkan() { perlu = true },
    geser(x, y) { geser = [x, y] },
    buka(t) { u.uBuka.value = t * 260; perlu = true },
    warna(a, b = a, t = 0) {
      if (b === 'kota' && a !== 'kota') return api.warna(b, a, 1 - t)
      let jalan = null // dari terang ke gelap, jalan berpendar kuningan supaya tidak hilang di tengah
      if (a === 'kota' && b !== 'kota') { if (t < .5) { b = 'malam'; t *= 2; jalan = t < .4 ? [PALET.kota.jalan, PALET.kota.cahaya, t / .4] : [PALET.kota.cahaya, PALET.malam.jalan, (t - .4) / .6] } else { a = 'malam'; t = t * 2 - 1 } }
      const p = PALET[a], q = PALET[b]; for (const [k, n] of [['uDasar', 'dasar'], ['uJalan', 'jalan'], ['uGaris', 'garis'], ['uCahaya', 'cahaya']]) u[k].value.lerpColors(p[n], q[n], t); if (jalan) u.uJalan.value.lerpColors(...jalan); perlu = true; return '#' + u.uDasar.value.getHexString(T.LinearSRGBColorSpace) },
    naik(id, t) { const k = kawasan[id]; if (k) { k.muncul.value = t; k.m.visible = t > .005 } perlu = true },
    rute(i, t) { const s = i < 0 ? 0 : campur(pj[i], pj[Math.min(i + 1, pj.length - 1)], t); bayang.uniforms.uSampai.value = isi.uniforms.uSampai.value = s; mRute.forEach(m => m.visible = s > .01); perlu = true },
    titikRute(i, t) { // posisi di sepanjang rute, untuk kamera
      const g = jalur[i]; let L = 0; const s = []; for (let k = 1; k < g.length; k++) s.push(L += Math.hypot(g[k][0] - g[k - 1][0], g[k][1] - g[k - 1][1]))
      const c = t * L; let k = s.findIndex(v => v >= c); if (k < 0) k = s.length - 1; const a = k ? s[k - 1] : 0, f = (c - a) / ((s[k] - a) || 1); return [campur(g[k][0], g[k + 1][0], f), campur(g[k][1], g[k + 1][1], f)]
    },
    layar(x, y, naik = 0) { vp.set(x * SK, tinggi(x, y) + naik, -y * SK).project(kam); const jr = kam.position.distanceTo(vp.clone().unproject(kam)); return { x: (vp.x + 1) / 2 * LB, y: (1 - vp.y) / 2 * H, skala: H / (2 * Math.tan(kam.fov * Math.PI / 360) * jr), depan: vp.z < 1 } },
    async gambarDiam() { gambar(); return R.domElement.toDataURL('image/webp', .8) },
    hitung: () => R.info.render,
  }
  return api
}
