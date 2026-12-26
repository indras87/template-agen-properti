# Ruas Properti

Contoh tayang: https://indras87.github.io/template-agen-properti/

Template website kantor agen properti. HTML, CSS, dan JavaScript biasa, tanpa proses build di server. 39 halaman.

[![Beranda Ruas: peta 3D Bandung dengan rumah berdiri di lokasinya](tangkapan/beranda.webp)](https://indras87.github.io/template-agen-properti/)

## Tampilan

Rumah di peta muncul sebagai sketsa arsitektur, lalu terisi menjadi foto saat halaman digulir.

| Sketsa | Foto |
|---|---|
| ![Dago, rumah masih berupa sketsa](tangkapan/sketsa.webp) | ![Dago, rumah sudah berupa foto](tangkapan/cerita.webp) |

| | |
|---|---|
| ![Daftar properti dengan saringan dan peta](tangkapan/properti.webp) | ![Halaman detail properti](tangkapan/detail.webp) |
| ![Penampang ketinggian lima kawasan](tangkapan/kawasan.webp) | ![Simulasi biaya berbentuk jalan](tangkapan/biaya.webp) |
| ![Agen berdiri di balok setinggi kawasannya](tangkapan/agen.webp) | |

### Ponsel

| Beranda | Cerita kota | Kawasan | Properti |
|---|---|---|---|
| ![Beranda di ponsel](tangkapan/ponsel-beranda.webp) | ![Cerita kota di ponsel](tangkapan/ponsel-cerita.webp) | ![Halaman kawasan di ponsel](tangkapan/ponsel-kawasan.webp) | ![Daftar properti di ponsel](tangkapan/ponsel-properti.webp) |

## Menjalankan

Butuh server lokal karena peta memuat data lewat `fetch`:

```bash
python3 -m http.server 4331
```

Lalu buka http://localhost:4331. Untuk tayang, unggah seluruh folder ke hosting statis apa pun, misalnya GitHub Pages.

## Mengganti isi

| Yang diubah | Tempatnya |
|---|---|
| Nama kantor, WhatsApp, alamat, jam buka, nomor izin | `situs` di `alat/data.mjs` |
| Listing, kawasan, agen | `alat/data.mjs` |
| Semua warna | `warna` dan `kawasan` di `alat/data.mjs` |
| Panduan | `alat/artikel.mjs` |
| Susunan halaman, menu, kaki halaman | `alat/bangun.mjs` |

Setelah mengubah, jalankan:

```bash
node alat/bangun.mjs
```

Semua berkas `.html`, `js/data.js`, dan `sitemap.xml` dibuat ulang. **Jangan mengubah `.html` langsung**, karena akan tertimpa.

Foto listing bernama `foto/rs-101-1.webp` (besar) dan `foto/rs-101-1-k.webp` (kecil). Ukurannya dicatat di `foto/ukuran.json`. Foto `potong-*.webp` dan `agen-*.webp` berlatar transparan. Setelah mengganti foto `potong-*` atau warna `tinta`, buat ulang sketsanya dengan `python3 alat/sketsa.py` (butuh Pillow dan NumPy).

## Sebelum tayang

- Ganti semua data bertanda "contoh": listing, agen, foto, nomor izin, nomor WhatsApp, dan alamat.
- Hapus baris `noindex` (`data-contoh`) di `alat/bangun.mjs` dan isi `situs.url`.
- Hapus kalimat "Contoh template" di kaki halaman, tetapi **pertahankan kredit OpenStreetMap**. Itu syarat lisensinya.
- Minta PPAT atau konsultan pajak memeriksa rumus di `js/biaya.js`.
- Formulir membuka WhatsApp. Belum ada pengiriman ke email atau CRM.

## Mengganti kota

Data peta dibuat dengan tiga skrip di `alat/peta/`, urut: `ambil.py` (unduh OpenStreetMap dan ketinggian), `siap.py` (padatkan, butuh Pillow dan NumPy), `rute.py` (rute jalan antar kawasan). Titik kawasan ada di variabel `S`. Lokasi berkas di dalamnya masih menunjuk `/tmp/ruas`, jadi sesuaikan dulu.

## Sumber

- Peta: OpenStreetMap (ODbL). Ketinggian: Terrain Tiles di AWS. Diolah menjadi `data/peta/*.json`.
- Foto: Pexels, daftar lengkap di `foto/SUMBER.txt`. Foto rumah dan orang hanya ilustrasi.
- Huruf: Overpass. Pustaka dari jsDelivr: Three.js 0.188.0, GSAP 3.15.1, Lenis 1.3.32.
