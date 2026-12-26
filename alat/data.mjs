// Sumber isi situs. Ubah di sini, lalu jalankan: node alat/bangun.mjs
// Semua listing, agen, harga, dan nomor izin di berkas ini adalah CONTOH.

export const situs = {
  nama: 'Ruas', lengkap: 'Ruas Properti',
  url: 'https://indras87.github.io/template-agen-properti/', // alamat tayang, diakhiri garis miring
  wa: '6280000000000', telepon: '0800 0000 0000', email: 'halo@contoh.id',
  alamat: 'Jalan Braga (alamat contoh), Bandung', jam: [9, 18],
  izin: 'NIB 0000000000000 (contoh)', standar: 'Sertifikat Standar P4 00000000 (contoh)',
  badan: 'PT Ruas Properti Nusantara (contoh)',
}

// Seluruh warna situs. Menjadi css/warna.css dan dipakai juga oleh peta 3D.
export const warna = {
  tinta: '#12263A',  // teks, tombol, jalan di peta, kaki halaman
  redup: '#51606E',  // teks sekunder
  bidang: '#DCE5EB', // pembuka, peta kota, blok formulir
  kabut: '#F2F5F7',  // latar bagian biaya
  garis: '#CFD8DE',  // garis pemisah
  marka: '#D9A23B',  // sorotan: rute, marka jalan, tombol saat disorot
  data: '#1A5C80',   // garis dan kolom grafik
  kontur: '#8CA0AE', // garis ketinggian di peta kota
}

// Turunan biru tua: makin tinggi kawasannya, makin terang birunya. Dipakai di peta, kartu, halaman kawasan, dan agen.
export const kawasan = [
  { id: 'braga', nama: 'Braga', warna: '#2B5575', gelap: '#17354C', mdpl: 709, km: 0,
    ringkas: 'Pusat kota lama. Turun dari rumah, langsung sampai.',
    cerita: 'Bangunan lama, ruko, dan apartemen berbagi jalan yang sama. Cocok untuk yang ingin serba berjalan kaki, atau yang mencari alamat usaha.',
    perlu: 'Sebagian bangunan di sini berstatus cagar budaya. Cek statusnya ke Pemerintah Kota sebelum merencanakan renovasi.',
    hidup: 'Rumah tapak jarang. Yang lebih sering tersedia adalah apartemen, ruko, dan rumah kantor.',
    dekat: [['Braga Citywalk', 'mal', 0.1], ['Museum Konferensi Asia-Afrika', 'museum', 0.4], ['Taman Balai Kota Bandung', 'taman', 0.5], ['SMP Negeri 5 Bandung', 'sekolah', 0.6], ['Alun-Alun Kota Bandung', 'taman', 0.6], ['Stasiun Bandung', 'stasiun', 0.9], ['RS Santosa', 'rumah sakit', 1.0], ['Gerbang Tol Pasteur', 'gerbang tol', 4.9]],
    foto: ['braga-jalan', 'braga-tanda', 'braga-trotoar'], agen: 'sarah' },
  { id: 'buahbatu', nama: 'Buah Batu', warna: '#224663', gelap: '#112A40', mdpl: 680, km: 7.3,
    ringkas: 'Datar, dekat tol, dan masih ada rumah di bawah dua miliar.',
    cerita: 'Komplek lama yang rindang di sisi selatan kota. Jalannya datar, sekolah dan rumah sakit dekat, dan pintu tol bisa dicapai tanpa menyeberang pusat kota.',
    perlu: 'Arah selatan menuju Bojongsoang beberapa kali tergenang saat hujan besar, terakhir Desember 2026. Tanyakan riwayat genangan sampai tingkat gang, bukan hanya nama komplek.',
    hidup: 'Rumah satu sampai dua lantai di dalam komplek, dengan lebar jalan yang sangat beragam.',
    dekat: [['Mayapada Hospital', 'rumah sakit', 0.2], ['SMA Negeri 22 Bandung', 'sekolah', 0.7], ['ISBI Bandung', 'kampus', 0.8], ['SMK Negeri 4 Bandung', 'sekolah', 0.9], ['Universitas Islam Nusantara', 'kampus', 1.3], ['Gerbang Tol Buah Batu', 'gerbang tol', 1.5], ['Transmart', 'mal', 2.2], ['Stasiun Kiaracondong', 'stasiun', 3.0]],
    foto: ['buahbatu-atap', 'buahbatu-kota'], agen: 'hendra' },
  { id: 'dago', nama: 'Dago', warna: '#386588', gelap: '#1F435E', mdpl: 788, km: 4.3,
    ringkas: 'Pohon besar, udara sejuk, kampus di ujung jalan.',
    cerita: 'Jalan utamanya ramai, tetapi satu belokan saja sudah sunyi. Banyak rumah berdiri di tanah berkontur, jadi taman dan pandangannya jarang sama.',
    perlu: 'Seluruh Kelurahan Dago masuk Kawasan Bandung Utara. Izin membangun dan menambah bangunan lebih ketat, jadi periksa zona per bidang tanah.',
    hidup: 'Rumah lama di tanah luas, hunian dekat kampus, dan rumah baru di lereng.',
    dekat: [['Universitas Komputer Indonesia', 'kampus', 0.3], ['Hutan Kota Babakan Siliwangi', 'taman', 0.4], ['Institut Teknologi Bandung', 'kampus', 0.7], ['SD Darul Hikam', 'sekolah', 0.7], ['RS Santo Borromeus', 'rumah sakit', 1.0], ['Cihampelas Walk', 'mal', 1.4], ['Stasiun Bandung', 'stasiun', 3.5], ['Gerbang Tol Pasteur', 'gerbang tol', 4.4]],
    foto: ['dago-udara', 'dago-hijau'], agen: 'ratna' },
  { id: 'setiabudi', nama: 'Setiabudi', warna: '#487596', gelap: '#2A506C', mdpl: 866, km: 6.5,
    ringkas: 'Paling tinggi dari lima kawasan kami, dan paling dingin saat pagi.',
    cerita: 'Perumahan mapan di lereng menuju Lembang. Jalannya menanjak, halamannya luas, dan beberapa kampus besar ada di sekitarnya.',
    perlu: 'Kelurahan di Sukasari dan Cidadap masuk Kawasan Bandung Utara. Selain izin, periksa juga dinding penahan tanah bila rumahnya di lereng.',
    hidup: 'Rumah dua lantai di lahan luas, sebagian dengan pandangan ke kota.',
    dekat: [['Politeknik Pariwisata NHI Bandung', 'kampus', 0.1], ['Universitas Pasundan Kampus IV', 'kampus', 0.4], ['SMP Negeri 15 Bandung', 'sekolah', 0.5], ['Universitas Pendidikan Indonesia', 'kampus', 1.0], ['RSAU dr. M. Salamun', 'rumah sakit', 1.3], ['Setrasari Mall', 'mal', 1.7], ['Paris Van Java', 'mal', 2.1], ['Gerbang Tol Pasteur', 'gerbang tol', 3.2]],
    foto: ['setiabudi-isola'], agen: 'bimo' },
  { id: 'parahyangan', nama: 'Kota Baru Parahyangan', pendek: 'Parahyangan', warna: '#1A3854', gelap: '#0C1E30', mdpl: 661, km: 20.9,
    ringkas: 'Kota mandiri di barat, dekat stasiun kereta cepat.',
    cerita: 'Rumahnya tersusun dalam klaster yang disebut tatar. Jalannya lebar, sekolah dan rumah sakit ada di dalam kawasan.',
    perlu: 'Letaknya di Padalarang, Kabupaten Bandung Barat. Untuk ke pusat Bandung setiap hari, Anda bergantung pada tol atau kereta. Tanyakan juga iuran lingkungan tiap tatar.',
    hidup: 'Rumah klaster dengan desain seragam dan jalan lingkungan yang lebar.',
    dekat: [['Al Irsyad Satya Islamic School', 'sekolah', 0.4], ['Universitas Santo Borromeus', 'kampus', 0.5], ['RS Cahya Kawaluyan', 'rumah sakit', 0.7], ['BPK Penabur Kota Baru Parahyangan', 'sekolah', 1.2], ['Bandung Alliance Intercultural School', 'sekolah', 1.7], ['Taman Bumi Hejo', 'taman', 1.8], ['Gerbang Tol Padalarang Timur', 'gerbang tol', 2.4], ['Stasiun Padalarang', 'stasiun', 3.0]],
    foto: ['parahyangan-klaster', 'parahyangan-atap'], agen: 'nadia' },
]

const F = (...a) => a.map(([src, ruang]) => ({ src, ruang }))
export const properti = [
  { id: 'rumah-batu-tubagus-ismail', kode: 'RS-101', judul: 'Rumah batu di Tubagus Ismail', kw: 'dago', jenis: 'Rumah', tr: 'jual', harga: 6900, status: 'Tersedia', jalan: 'Jalan Tubagus Ismail', pos: [5756, 2205],
    lt: 420, lb: 365, kt: 4, km: 4, lantai: 2, carport: 2, listrik: 7700, air: 'PDAM dan sumur', lebar: 7, hadap: 'Timur', sertifikat: 'SHM', izin: 'IMB, sesuai bangunan', tahun: 2019, perabot: 'Sebagian', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'ratna', baru: '2026-12-22', potong: '41748422',
    foto: F([41748422, 'Tampak depan'], [41748420, 'Ruang tamu'], [41748419, 'Ruang keluarga'], [41389908, 'Selasar lantai dua'], [40808117, 'Kamar mandi tamu']),
    uraian: 'Dinding batu alamnya menahan panas sore, dan ruang keluarganya menerima cahaya dari jendela setinggi dua lantai. Letaknya satu belokan dari jalan utama, sehingga suara kendaraan hampir tidak masuk.',
    catatan: 'Tanahnya turun sekitar satu meter ke belakang. Talang sisi utara perlu dibersihkan dua kali setahun karena daun.' },
  { id: 'rumah-pergola-cisitu', kode: 'RS-102', judul: 'Rumah berpergola di Cisitu', kw: 'dago', jenis: 'Rumah', tr: 'jual', harga: 4750, status: 'Tersedia', jalan: 'Jalan Cisitu Baru', pos: [5193, 2390],
    lt: 288, lb: 240, kt: 4, km: 3, lantai: 2, carport: 1, listrik: 5500, air: 'Sumur', lebar: 5, hadap: 'Selatan', sertifikat: 'SHM', izin: 'PBG', tahun: 2022, perabot: 'Kosong', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'ratna', baru: '2026-12-18', potong: '41389829',
    foto: F([41389802, 'Teras depan'], [41389836, 'Ruang keluarga'], [41389844, 'Dapur'], [41389838, 'Sudut baca'], [41389782, 'Selasar taman']),
    uraian: 'Pintu masuknya lewat pergola dan taman, bukan garasi. Dapur menyatu dengan ruang keluarga, dan selasar samping cukup lebar untuk meja makan luar.',
    catatan: 'Lebar jalan lima meter. Dua mobil bisa berpapasan, tetapi pelan.' },
  { id: 'rumah-kolam-geger-kalong', kode: 'RS-103', judul: 'Rumah taman dan kolam di Gegerkalong', kw: 'setiabudi', jenis: 'Rumah', tr: 'jual', harga: 9800, status: 'Tersedia', jalan: 'Jalan Gegerkalong Tengah', pos: [2937, 4160],
    lt: 760, lb: 520, kt: 5, km: 5, lantai: 2, carport: 3, listrik: 11000, air: 'Sumur dan tandon', lebar: 8, hadap: 'Utara', sertifikat: 'SHM', izin: 'IMB, sesuai bangunan', tahun: 2018, perabot: 'Lengkap', genang: 'Tidak ada menurut pemilik', kpr: false, agen: 'bimo', baru: '2026-12-20',
    foto: F([35361403, 'Kolam dan teras'], [34277689, 'Teras berkumpul'], [34277682, 'Kamar utama'], [35361402, 'Taman samping'], [28586220, 'Kamar mandi utama']),
    uraian: 'Hampir separuh tanahnya taman. Teras berkumpul menghadap kolam dan bisa ditutup saat hujan, jadi bagian luar rumah ini terpakai sepanjang tahun.',
    catatan: 'Perawatan kolam dan taman perlu dihitung. Pemilik sekarang memakai jasa rutin tiap minggu.' },
  { id: 'rumah-balkon-budi-sari', kode: 'RS-104', judul: 'Rumah balkon kayu di Budi Sari', kw: 'setiabudi', jenis: 'Rumah', tr: 'jual', harga: 3900, status: 'Dalam proses', jalan: 'Jalan Budi Sari', pos: [3376, 3753],
    lt: 210, lb: 230, kt: 4, km: 3, lantai: 2, carport: 1, listrik: 4400, air: 'PDAM', lebar: 6, hadap: 'Barat', sertifikat: 'SHM', izin: 'PBG', tahun: 2021, perabot: 'Sebagian', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'bimo', baru: '2026-12-12', potong: '41389808',
    foto: F([41389808, 'Tampak samping'], [41389905, 'Ruang keluarga'], [41389839, 'Dapur'], [32956271, 'Kamar utama'], [5904875, 'Kamar mandi']),
    uraian: 'Balkon kayunya menghadap lembah kecil. Ruang keluarga dua lantai membuat rumah 230 meter persegi ini terasa jauh lebih besar.',
    catatan: 'Menghadap barat. Tirai tebal di kamar depan sudah terpasang dan ikut dijual.' },
  { id: 'sewa-rumah-kaca-budiasih', kode: 'RS-105', judul: 'Rumah kaca di antara pohon, Budiasih', kw: 'setiabudi', jenis: 'Rumah', tr: 'sewa', harga: 165, status: 'Tersedia', jalan: 'Jalan Budiasih', pos: [3119, 3452],
    lt: 390, lb: 260, kt: 3, km: 3, lantai: 2, carport: 2, listrik: 5500, air: 'Sumur', lebar: 5, hadap: 'Timur', sertifikat: 'SHM', izin: 'IMB, sesuai bangunan', tahun: 2016, perabot: 'Lengkap', genang: 'Tidak ada menurut pemilik', kpr: false, agen: 'fajar', baru: '2026-12-23', potong: '40808122',
    foto: F([40808122, 'Tampak depan'], [40808283, 'Ruang keluarga'], [16846487, 'Jendela taman'], [37153448, 'Kamar utama']),
    uraian: 'Dinding depannya hampir seluruhnya kaca, tetapi terlindung pohon. Sewa minimal satu tahun, perabot lengkap, dan pemilik menanggung perawatan taman.',
    catatan: 'Karena banyak pohon, rumah ini teduh dan agak lembap. Alat pengering udara tersedia.' },
  { id: 'sewa-apartemen-braga', kode: 'RS-106', judul: 'Apartemen sudut dengan pandangan kota', kw: 'braga', jenis: 'Apartemen', tr: 'sewa', harga: 72, status: 'Tersedia', jalan: 'Jalan Braga', pos: [4970, -1627],
    lt: null, lb: 58, kt: 2, km: 1, lantai: 1, carport: 1, listrik: 2200, air: 'PDAM', lebar: null, hadap: 'Utara', sertifikat: 'SHMSRS', izin: 'SLF gedung', tahun: 2015, perabot: 'Lengkap', genang: 'Tidak relevan, lantai 14', kpr: false, agen: 'sarah', baru: '2026-12-24',
    foto: F([30765736, 'Ruang tamu'], [7534285, 'Balkon tertutup'], [34538309, 'Kamar kedua'], [19399818, 'Ruang makan']),
    uraian: 'Unit sudut dengan dua sisi jendela. Dari ruang tamu terlihat pegunungan di utara saat pagi cerah.',
    catatan: 'Iuran pengelolaan gedung dibayar terpisah tiap bulan. Mintalah tagihan tiga bulan terakhir.' },
  { id: 'rumah-kantor-naripan', kode: 'RS-107', judul: 'Rumah kantor tiga lantai di Tamblong', kw: 'braga', jenis: 'Ruko', tr: 'jual', harga: 8500, status: 'Tersedia', jalan: 'Jalan Tamblong', pos: [5217, -1671],
    lt: 150, lb: 390, kt: 4, km: 4, lantai: 3, carport: 2, listrik: 11000, air: 'PDAM', lebar: 12, hadap: 'Barat', sertifikat: 'HGB', izin: 'PBG', tahun: 2023, perabot: 'Sebagian', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'sarah', baru: '2026-12-15', potong: '34880778',
    foto: F([34880778, 'Tampak depan'], [34945636, 'Ruang makan lantai dua'], [34964418, 'Kamar utama']),
    uraian: 'Lantai bawah untuk usaha, dua lantai di atasnya untuk tinggal. Tangganya terpisah, jadi tamu kantor tidak melewati ruang keluarga.',
    catatan: 'Sertifikatnya HGB. Sisa masa berlakunya tertulis di berkas dan bisa Anda lihat sebelum menawar.' },
  { id: 'rumah-muka-lebar-batu-kencana', kode: 'RS-108', judul: 'Rumah muka lebar di Batu Kencana', kw: 'buahbatu', jenis: 'Rumah', tr: 'jual', harga: 2350, status: 'Tersedia', jalan: 'Jalan Batu Kencana', pos: [7817, -4568],
    lt: 180, lb: 160, kt: 3, km: 2, lantai: 2, carport: 2, listrik: 3500, air: 'PDAM', lebar: 7, hadap: 'Selatan', sertifikat: 'SHM', izin: 'PBG', tahun: 2024, perabot: 'Kosong', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'hendra', baru: '2026-12-21', potong: '9976121',
    foto: F([9976121, 'Tampak depan'], [40808026, 'Ruang keluarga'], [36777972, 'Dapur'], [11018286, 'Kamar utama']),
    uraian: 'Mukanya dua belas meter, jadi dua mobil bisa parkir berdampingan tanpa menutup jalan. Bangunan baru dan belum pernah ditempati.',
    catatan: 'Taman depan masih kosong. Anggarkan penanaman bila ingin langsung teduh.' },
  { id: 'rumah-satu-lantai-parakan', kode: 'RS-109', judul: 'Rumah satu lantai di Parakan', kw: 'buahbatu', jenis: 'Rumah', tr: 'jual', harga: 1650, status: 'Tersedia', jalan: 'Jalan Parakan Indah Raya', pos: [7337, -4859],
    lt: 135, lb: 95, kt: 3, km: 2, lantai: 1, carport: 1, listrik: 2200, air: 'PDAM', lebar: 6, hadap: 'Timur', sertifikat: 'SHM', izin: 'IMB, sesuai bangunan', tahun: 2017, perabot: 'Kosong', genang: 'Jalan depan, semata kaki, 2021', kpr: true, agen: 'hendra', baru: '2026-12-19',
    foto: F([38774757, 'Pintu masuk'], [40808278, 'Ruang tamu'], [14714648, 'Dapur'], [19866478, 'Kamar kedua']),
    uraian: 'Semua ruang ada di satu lantai, cocok untuk orang tua atau keluarga dengan anak kecil. Fondasinya disiapkan untuk lantai dua.',
    catatan: 'Jalan depan pernah tergenang semata kaki pada 2021. Lantai rumah sudah dinaikkan 40 sentimeter sejak itu.' },
  { id: 'sewa-rumah-putih-guntursari', kode: 'RS-110', judul: 'Rumah putih di Guntursari', kw: 'buahbatu', jenis: 'Rumah', tr: 'sewa', harga: 48, status: 'Tersedia', jalan: 'Jalan Guntursari Wetan', pos: [7677, -4452],
    lt: 120, lb: 130, kt: 3, km: 2, lantai: 2, carport: 1, listrik: 2200, air: 'PDAM', lebar: 5, hadap: 'Utara', sertifikat: 'SHM', izin: 'IMB, sesuai bangunan', tahun: 2020, perabot: 'Sebagian', genang: 'Tidak ada menurut pemilik', kpr: false, agen: 'fajar', baru: '2026-12-17', potong: '17174767',
    foto: F([17174767, 'Tampak depan'], [13600515, 'Ruang depan'], [37760317, 'Dapur']),
    uraian: 'Rumah sewa dua lantai dengan teras atap. Sekolah dan rumah sakit bisa dicapai dengan berjalan kaki.',
    catatan: 'Pemilik meminta sewa dibayar tahunan di muka, dengan uang jaminan setara satu bulan.' },
  { id: 'rumah-sudut-kolam-wangsapraja', kode: 'RS-111', judul: 'Rumah sudut berkolam di Wangsapraja', kw: 'parahyangan', jenis: 'Rumah', tr: 'jual', harga: 5400, status: 'Tersedia', jalan: 'Jalan Wangsapraja Wetan', pos: [-9187, 5044],
    lt: 450, lb: 310, kt: 4, km: 4, lantai: 2, carport: 2, listrik: 7700, air: 'Air kawasan', lebar: 10, hadap: 'Timur', sertifikat: 'SHM', izin: 'PBG', tahun: 2022, perabot: 'Sebagian', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'nadia', baru: '2026-12-23',
    foto: F([40808027, 'Kolam dan halaman'], [40808230, 'Ruang tamu'], [30816307, 'Kamar utama'], [40808318, 'Kamar mandi']),
    uraian: 'Kavling sudut, jadi cahaya masuk dari tiga sisi. Kolamnya tidak terlihat dari jalan, dan ruang tamu setinggi dua lantai langsung menghadapnya.',
    catatan: 'Kavling sudut berarti dua sisi pagar untuk dirawat. Iuran lingkungan ditagih tiap bulan.' },
  { id: 'rumah-atap-miring-wangsakerta', kode: 'RS-112', judul: 'Rumah atap miring di Wangsakerta', kw: 'parahyangan', jenis: 'Rumah', tr: 'jual', harga: 3200, status: 'Tersedia', jalan: 'Jalan Wangsakerta', pos: [-9398, 4969],
    lt: 240, lb: 205, kt: 3, km: 3, lantai: 2, carport: 2, listrik: 5500, air: 'Air kawasan', lebar: 9, hadap: 'Utara', sertifikat: 'SHM', izin: 'PBG', tahun: 2020, perabot: 'Kosong', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'nadia', baru: '2026-12-16', potong: '35361410',
    foto: F([35361410, 'Tampak depan'], [39404266, 'Dapur'], [7031620, 'Kamar mandi utama'], [41765601, 'Pintu masuk']),
    uraian: 'Kisi kayu di lantai dua menyaring matahari sore tanpa menutup angin. Halaman depannya landai dan langsung menyambung ke taman lingkungan.',
    catatan: 'Kisi kayu perlu dilapis ulang setiap dua sampai tiga tahun.' },
  { id: 'terjual-rumah-kolam-mayang', kode: 'RS-088', judul: 'Rumah putih berkolam di Mayang', kw: 'parahyangan', jenis: 'Rumah', tr: 'jual', harga: 4600, status: 'Terjual', jalan: 'Bulevar Mayang Sunda', pos: [-9550, 5007],
    lt: 360, lb: 250, kt: 4, km: 3, lantai: 2, carport: 2, listrik: 5500, air: 'Air kawasan', lebar: 10, hadap: 'Selatan', sertifikat: 'SHM', izin: 'PBG', tahun: 2021, perabot: 'Kosong', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'nadia', baru: '2026-11-28',
    foto: F([40807982, 'Kolam dan teras']), uraian: 'Terjual November 2026. Halaman ini tetap ada sebagai arsip harga penawaran terakhir.', catatan: 'Harga yang tampil adalah harga penawaran terakhir, bukan harga transaksi.' },
  { id: 'terjual-rumah-halaman-rajamantri', kode: 'RS-091', judul: 'Rumah halaman luas di Rajamantri', kw: 'buahbatu', jenis: 'Rumah', tr: 'jual', harga: 3700, status: 'Terjual', jalan: 'Jalan Rajamantri Tengah', pos: [7511, -4290],
    lt: 400, lb: 220, kt: 4, km: 3, lantai: 2, carport: 4, listrik: 5500, air: 'PDAM', lebar: 7, hadap: 'Barat', sertifikat: 'SHM', izin: 'IMB, sesuai bangunan', tahun: 2014, perabot: 'Kosong', genang: 'Tidak ada menurut pemilik', kpr: true, agen: 'hendra', baru: '2026-12-02',
    foto: F([8134821, 'Halaman depan']), uraian: 'Terjual Desember 2026. Halaman ini tetap ada sebagai arsip harga penawaran terakhir.', catatan: 'Harga yang tampil adalah harga penawaran terakhir, bukan harga transaksi.' },
]

export const agen = [
  { id: 'ratna', nama: 'Ratna Pradipta', foto: 40230519, kw: 'dago', peran: 'Penanggung jawab Dago', sejak: 2014, bahasa: 'Indonesia, Sunda, Inggris', kata: 'Saya selalu mengajak calon pembeli datang dua kali: pagi, lalu saat jam pulang kantor. Jalan yang sama bisa terasa sangat berbeda.' },
  { id: 'bimo', nama: 'Bimo Santika', foto: 31268612, kw: 'setiabudi', peran: 'Penanggung jawab Setiabudi', sejak: 2016, bahasa: 'Indonesia, Inggris, Mandarin', kata: 'Di lereng, yang pertama saya lihat bukan rumahnya, tetapi dinding penahan dan saluran airnya.' },
  { id: 'sarah', nama: 'Sarah Amalia', foto: 11527808, kw: 'braga', peran: 'Manajer, penanggung jawab Braga', sejak: 2011, bahasa: 'Indonesia, Inggris', kata: 'Bangunan lama punya cerita, tetapi juga punya aturan. Keduanya saya jelaskan sebelum Anda menawar.' },
  { id: 'hendra', nama: 'Hendra Wijaya', foto: 4584493, kw: 'buahbatu', peran: 'Penanggung jawab Buah Batu', sejak: 2009, bahasa: 'Indonesia, Sunda', kata: 'Saya mencatat gang mana yang tergenang setiap musim hujan. Catatan itu boleh Anda minta.' },
  { id: 'nadia', nama: 'Nadia Kusuma', foto: 40289223, kw: 'parahyangan', peran: 'Penanggung jawab Kota Baru Parahyangan', sejak: 2018, bahasa: 'Indonesia, Inggris', kata: 'Tiap tatar punya iuran dan aturan sendiri. Saya kirimkan perbandingannya sebelum kita berangkat survei.' },
  { id: 'fajar', nama: 'Fajar Ramadhan', foto: 16361823, kw: 'buahbatu', peran: 'Spesialis sewa, semua kawasan', sejak: 2020, bahasa: 'Indonesia, Inggris', kata: 'Perjanjian sewa yang baik menulis siapa memperbaiki apa. Itu yang paling sering dilupakan.' },
]

// foto kawasan dan suasana: nama berkas -> [nomor Pexels, teks alternatif]
export const fotoLain = {
  'braga-tanda': [31169421, 'Tanda nama Jalan Braga di Bandung'],
  'braga-jalan': [32327669, 'Peserta berkostum tradisional di Jalan Braga yang rindang'],
  'braga-trotoar': [31904327, 'Trotoar di pusat kota Bandung'],
  'buahbatu-atap': [1131868, 'Atap genteng permukiman padat dilihat dari udara'],
  'buahbatu-kota': [33639827, 'Jalan lurus membelah permukiman Bandung dilihat dari atas'],
  'dago-udara': [4527975, 'Rumah besar di antara pepohonan dilihat dari udara'],
  'dago-hijau': [760571, 'Perbukitan hijau dengan permukiman di kejauhan'],
  'setiabudi-isola': [37564068, 'Gedung Isola di kampus Universitas Pendidikan Indonesia'],
  'parahyangan-klaster': [32170345, 'Klaster rumah putih di tengah ruang hijau dilihat dari udara'],
  'parahyangan-atap': [7339349, 'Deretan atap rumah klaster tepat dari atas'],
  'kunci': [8112187, 'Tangan menyerahkan kunci rumah'],
  'kunci-lebar': [7937691, 'Kunci rumah berpindah tangan'],
  'kota-malam': [9468443, 'Permukiman dan lampu kota pada malam hari'],
  'atap-warna': [6427953, 'Atap rumah berwarna-warni dilihat dari udara'],
}
