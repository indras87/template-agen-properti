# Arah desain Ruas

Kantor agen yang memegang lima kawasan Bandung. Terang, tenang, profesional, dan tidak bisa tertukar dengan kota lain.

| Keputusan | Alasan |
|---|---|
| Hero berupa peta 3D dari jalan, bangunan, dan ketinggian asli Bandung | Pembeli memilih lokasi lebih dulu. Data asli membuat situs ini tidak bisa disalin untuk kota lain tanpa diganti datanya. |
| Biru tua, perak dingin, dan kuningan redam | Peta terlihat seperti maket arsitek. Kuningan hanya untuk rute, marka jalan, dan sorotan. |
| Lima kawasan memakai turunan biru tua, makin tinggi makin terang | Situs terlihat satu keluarga dan profesional. Terangnya tetap punya arti: ketinggian kawasan. Nama kawasan selalu tertulis, karena birunya berdekatan. |
| Overpass, satu keluarga huruf | Turunan huruf rambu jalan. |
| Papan teks dan tombol bergaris tepi di dalam | Bentuk rambu petunjuk arah. |
| Rumah dan agen dipotong dari latarnya | Rumah berdiri di peta seperti buku pop-up. Agen berdiri di balok setinggi kawasannya. |
| Panah di papan "Yang dekat dari sini" menunjuk arah sebenarnya | Dihitung dari koordinat, bukan hiasan. |
| Biaya digambar sebagai jalan dengan jalur keluar | Pembeli melihat ke mana uangnya pergi, tidak hanya totalnya. |
| Tiap listing punya "Yang perlu Anda tahu" | Kekurangan yang disebut lebih dulu membuat sisanya dipercaya. |
| Daftar tenaga ahli dan nomor izin tampil | Diwajibkan Permendag 33 Tahun 2025. |

## Arsiran dan sketsa

Sketsa dibuat dari foto rumah yang sama (`alat/sketsa.py`): garis tepi, lalu arsiran searah di bagian teduh dan arsiran silang di bagian gelap. Di latar terang ia gambar pena, di latar biru ia blueprint.

| Tempat | Bentuk |
|---|---|
| Rumah di peta (beranda, kawasan, detail) | Muncul sebagai sketsa, lalu foto terisi dari tanah ke atap |
| Bangunan di peta | Arsiran di dinding sisi bayangan, garis tepi atap seperti gambar aksonometri |
| Lereng di peta | Arsiran di sisi yang membelakangi cahaya |
| Penampang kawasan dan balok agen | Tanah yang terpotong diarsir, seperti di gambar potongan |
| Simulasi KPR | Bunga diarsir, pokok penuh. Terbaca juga tanpa membedakan warna |
| Kaki halaman | Elevasi jalan, digambar dari kiri ke kanan |
| Titip jual, 404, kartu "Semua properti" | Satu sketsa rumah |

Jangan menaruh arsiran di belakang teks panjang, dan jangan memberi ukuran pada sketsa karena angkanya tidak ada.

## Tata letak di peta

Rumah dan label di atas peta tidak memakai posisi tetap. `tata()` di `js/cerita.js` dan `susun()` di `js/kawasan.js` mengukur ruang kosong di antara menu, judul, panel, dan formulir, lalu kamera dan ukuran rumah menyesuaikan. Bila menambah elemen di atas peta, masukkan ke perhitungan itu. Bila ruangnya hanya cukup untuk satu rumah, rumah kedua disembunyikan dan tetap ada di daftar bawah.

## Warna

Semua warna ditetapkan di `alat/data.mjs` (`warna` dan `kawasan`), lalu `node alat/bangun.mjs` menulis `css/warna.css` dan `js/data.js`. Peta 3D membaca sumber yang sama. Setelah mengganti `bidang` atau `tinta`, buat ulang `foto/peta-diam.webp` (gambar cadangan saat 3D tidak tersedia).

Palet pertama (2026-12-26) kuning `#FFC72C`, hitam `#17181A`, dengan kawasan `#D2381F`, `#B92C74`, `#08704C`, `#5546C8`, `#0D62B8`. Diganti atas permintaan pemilik karena kurang profesional. Palet kedua memakai kawasan `#7C2F38`, `#69385F`, `#1F5A48`, `#3F4A86`, `#1A5C80`, lalu dibuat lebih netral.

## Gerak

| Bagian | Gerak |
|---|---|
| Pembuka | Jalan tergambar dari pusat kota, lalu rumah berdiri satu per satu |
| Memilih kawasan di kalimat pencarian | Peta terbang ke sana dan berganti warna |
| Cerita kota | Kamera mengikuti rute jalan sungguhan antar kawasan, bangunan tumbuh saat didekati |
| Agen | Balok naik sesuai ketinggian kawasan |
| Biaya | Mobil berjalan dari pembeli ke penjual, lebar jalur mengikuti angka |

Semua gerak mati bila pengguna memilih gerak dikurangi. Bila peta 3D gagal, halaman tetap terbaca dengan warna kawasan.

Hindari: krem dan terakota, gradasi ungu, label kecil di atas judul, nomor hiasan, kartu di dalam kartu, dan foto tanpa keterangan ruang.
