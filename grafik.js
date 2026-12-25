/* Data grafik interaktif di tiap studi kasus.
   Angka berasal dari buku kerja Excel dan hasil analisis proyek yang sama dengan deck PDF.
   n = nama tombol, t = judul, u = keterangan satuan, r = cara membaca
   d = baris data: [label, nilai, sorot (1/0), catatan]  |  s = nama dua seri untuk perbandingan
   f = jumlah desimal, a = awalan, z = akhiran, g = "garis" untuk grafik deret waktu */
const GRAFIK = {
  bnpl: [
    { n: 'Skor kredit', t: 'Risiko turun tajam setelah skor 550', u: 'Persentase pengguna yang gagal bayar', f: 1, z: '%',
      d: [['300–350', 51.7, 1, '3.345 pengguna'], ['351–450', 46.6, 1, '2.753 pengguna'], ['451–550', 48.7, 1, '1.717 pengguna'], ['551–650', 8.3, 0, '1.471 pengguna'], ['651–850', 6.5, 0, '1.059 pengguna']],
      r: 'Tiga kelompok pertama hampir sama berisikonya, jadi batas 550 lebih berguna daripada menilai setiap kenaikan skor.' },
    { n: 'Telat bayar', t: 'Risiko melonjak setelah telat 15 hari', u: 'Persentase pengguna yang gagal bayar, per lama keterlambatan', f: 1, z: '%',
      d: [['0–5 hari', 28.3, 0, '4.205 pengguna'], ['6–10 hari', 31.2, 0, '1.774 pengguna'], ['11–15 hari', 36.3, 0, '2.433 pengguna'], ['16–20 hari', 72.5, 1, '1.499 pengguna'], ['Di atas 20 hari', 75.6, 1, '434 pengguna']],
      r: 'Pengingat kepada pelanggan aktif sebaiknya dikirim sebelum hari ke-15.' },
    { n: 'Pekerjaan', t: 'Pelajar dan yang tidak bekerja paling sering gagal bayar', u: 'Persentase pengguna yang gagal bayar, per pekerjaan', f: 1, z: '%',
      d: [['Tidak bekerja', 48.7, 1, '2.632 pengguna'], ['Pelajar', 48.6, 1, '2.531 pengguna'], ['Karyawan', 32.7, 0, '2.632 pengguna'], ['Wiraswasta', 26.2, 0, '2.550 pengguna']],
      r: 'Pekerjaan ikut membedakan risiko, tetapi tidak setajam skor kredit.' },
    { n: 'Uji model', t: 'Skor model turun tanpa riwayat bayar', u: 'ROC AUC pada 3.104 data uji; 0,5 setara menebak dan 1 sempurna', f: 2, s: ['Dengan riwayat bayar', 'Hanya data pengajuan'], m: 1,
      d: [['Decision tree', 0.76, 0.683], ['Naive Bayes', 0.73, 0.655]],
      r: 'Riwayat bayar belum ada saat orang baru mengajukan, jadi angka kedua yang layak dipakai untuk menilai pemohon.' }
  ],
  suryahub: [
    { n: 'Keanggotaan', t: 'Member rata-rata berbelanja lebih sedikit', u: 'Rata-rata belanja per transaksi, juta rupiah', f: 2, a: 'Rp',
      d: [['Nonmember', 4.38, 0, '244 transaksi'], ['Member', 4.1, 1, '256 transaksi']],
      r: 'Selisihnya 6,2%, tetapi masih mungkin terjadi karena kebetulan.' },
    { n: 'Diskon', t: 'Diskon berkaitan dengan belanja lebih kecil pada nonmember', u: 'Rata-rata belanja per transaksi, juta rupiah', f: 2, a: 'Rp', s: ['Nonmember', 'Member'],
      d: [['Tanpa diskon', 4.67, 4.02], ['Dengan diskon', 4.08, 4.18]],
      r: 'Pola ini menjadi petunjuk untuk uji A/B. Data yang ada belum membuktikan sebab-akibatnya.' },
    { n: 'Kanal', t: 'Pembeli lintas kanal sedikit lebih tinggi', u: 'Rata-rata belanja per transaksi, juta rupiah', f: 2, a: 'Rp',
      d: [['Campuran', 4.46, 1, '173 transaksi'], ['Toko', 4.14, 0, '160 transaksi'], ['Daring', 4.1, 0, '167 transaksi']],
      r: 'Selisih antarkanal tidak signifikan (p = 0,20).' },
    { n: 'Kota', t: 'Belanja antarkota hampir sama', u: 'Rata-rata belanja per transaksi, juta rupiah', f: 2, a: 'Rp',
      d: [['Makassar', 4.43, 1, '95 transaksi'], ['Medan', 4.34, 0, '78 transaksi'], ['Bandung', 4.22, 0, '82 transaksi'], ['Surabaya', 4.18, 0, '78 transaksi'], ['Jakarta', 4.15, 0, '90 transaksi'], ['Papua', 4.06, 0, '77 transaksi']],
      r: 'Dengan p = 0,87, menargetkan promosi hanya berdasarkan kota belum punya dasar.' }
  ],
  digipeople: [
    { n: 'Sebelum dan sesudah', t: 'Nilai mustahil membuat rata-rata keluar dari skala', u: 'Rata-rata kolom pada data mentah dan data bersih', f: 2, s: ['Data mentah', 'Data bersih'],
      d: [['Technical skill', 24.55, 2.79], ['Job level', 17.48, 2.06], ['Performance', 16.21, 3.16], ['Teamwork', 10.72, 2.71], ['Job involvement', 10, 2.75]],
      r: 'Nilai tertinggi yang sah hanya 4 atau 5. Tanpa pembersihan, dashboard akan menampilkan rata-rata 24,55.' },
    { n: 'Kolom diperbaiki', t: 'Kota asal dan gender paling banyak diperbaiki', u: 'Jumlah sel yang diperbaiki, 10 kolom teratas dari 19', f: 0,
      d: [['Kota asal', 25, 1], ['Gender', 24, 1], ['Performance rating', 19, 0], ['Jarak dari rumah', 17, 0], ['Total masa kerja', 13, 0], ['Technical skill', 12, 0], ['Pelatihan setahun', 12, 0], ['Bidang pendidikan', 9, 0], ['Job level', 9, 0], ['Jumlah perusahaan', 9, 0]],
      r: 'Total 200 sel, sekitar 1% dari seluruh berkas, tetapi tersebar di 19 dari 27 kolom.' },
    { n: 'Kota asal', t: 'Pengisian otomatis membesarkan angka Madiun', u: 'Jumlah karyawan per kota pada data bersih, lima kota teratas', f: 0,
      d: [['Madiun', 97, 1, '72 pada data mentah'], ['Probolinggo', 67, 0], ['Gresik', 64, 0], ['Kediri', 64, 0], ['Pasuruan', 61, 0]],
      r: 'Dari 97 karyawan, 25 di antaranya hasil pengisian. Sekarang saya menyarankan label "Tidak diketahui" untuk kasus seperti ini.' },
    { n: 'Level jabatan', t: 'Sebagian besar karyawan ada di dua level terbawah', u: 'Jumlah karyawan per level jabatan', f: 0,
      d: [['Level 1', 271, 1], ['Level 2', 268, 1], ['Level 3', 114, 0], ['Level 4', 48, 0], ['Level 5', 34, 0]],
      r: 'Level 1 dan 2 mencakup 73% karyawan, jadi jalur karier keduanya paling berpengaruh.' }
  ],
  forecast: [
    { n: 'Uji 2025', t: 'Ramalan mengikuti naik turunnya penjualan 2025', u: 'Cangkir terjual per bulan', f: 0, g: 'garis', s: ['Penjualan sebenarnya', 'Ramalan Holt-Winters'],
      d: [['Jan', 4624, 4829], ['Feb', 4021, 4432], ['Mar', 4996, 4922], ['Apr', 4814, 4823], ['Mei', 5270, 5233], ['Jun', 5440, 5391], ['Jul', 5731, 5879], ['Agu', 5426, 5401], ['Sep', 4927, 5132], ['Okt', 5153, 5358], ['Nov', 5276, 5468], ['Des', 6298, 6324]],
      r: 'Galat terbesar ada di Februari: ramalan 411 cangkir lebih tinggi. Model dilatih dengan data 2021 sampai 2024.' },
    { n: 'Metode', t: 'Holt-Winters paling akurat dari tiga metode', u: 'Rata-rata galat (MAPE) pada 2025; makin kecil makin baik', f: 1, z: '%',
      d: [['Holt-Winters', 2.8, 1, 'Meleset 132 cangkir per bulan'], ['Rata-rata 3 bulan', 8.3, 0, 'Meleset 409 cangkir per bulan'], ['Bulan sama tahun lalu', 8.5, 0, 'Meleset 438 cangkir per bulan']],
      r: 'Dua metode sederhana hanya menangkap tren atau musim, sedangkan Holt-Winters menangkap keduanya.' },
    { n: 'Pesanan 2026', t: 'Desember butuh biji kopi paling banyak', u: 'Kebutuhan biji kopi per bulan termasuk cadangan, kilogram', f: 0, z: ' kg',
      d: [['Januari', 97.4, 0], ['Februari', 89.2, 0], ['Maret', 100, 0], ['April', 98, 0], ['Mei', 105.7, 0], ['Juni', 108.7, 0], ['Juli', 117, 0], ['Agustus', 108.8, 0], ['September', 102.9, 0], ['Oktober', 107.1, 0], ['November', 109.2, 0], ['Desember', 125.6, 1]],
      r: 'Hitungannya: cangkir hasil ramalan × 18 gram, ditambah cadangan 2,8%.' },
    { n: 'Hari', t: 'Sabtu paling ramai, Selasa paling sepi', u: 'Penjualan dibanding hari biasa (1,00 = hari biasa)', f: 2,
      d: [['Senin', 0.92, 0], ['Selasa', 0.89, 0], ['Rabu', 0.94, 0], ['Kamis', 0.98, 0], ['Jumat', 1.08, 0], ['Sabtu', 1.18, 1], ['Minggu', 1.12, 1]],
      r: 'Sabtu menjual sekitar 32% lebih banyak daripada Selasa. Jadwal staf bisa mengikuti pola ini.' }
  ],
  nangkau: [
    { n: 'Sumber pertumbuhan', t: 'Harga naik, jumlah terjual turun', u: 'Perubahan dari 2021 ke 2023', f: 1, z: '%', p: 1,
      d: [['Unit terjual', -2.6, 1], ['Pendapatan per unit', 4.1, 0], ['Total pendapatan', 1.4, 0]],
      r: 'Laporan yang hanya memuat pendapatan akan menyebut ini pertumbuhan, padahal permintaan sedikit turun.' },
    { n: 'Per produk', t: 'Hanya espresso yang terjual lebih banyak', u: 'Perubahan unit terjual dari 2021 ke 2023', f: 1, z: '%', p: 1,
      d: [['Espresso', 0.9, 1, '13.135 menjadi 13.248 unit'], ['Croissant', -2.1, 0, '7.113 menjadi 6.964 unit'], ['Cappuccino', -2.2, 0, '13.394 menjadi 13.097 unit'], ['Latte', -2.6, 0, '13.411 menjadi 13.062 unit'], ['Donat', -4.7, 0, '7.699 menjadi 7.339 unit'], ['Americano', -5.4, 0, '13.504 menjadi 12.770 unit']],
      r: 'Penurunan tersebar di lima produk, jadi penyebabnya kemungkinan bukan satu menu yang lemah.' },
    { n: 'Simulasi diskon', t: 'Diskon 10% impas jika unit naik sekitar 11%', u: 'Perubahan pendapatan jika harga dipotong 10%', f: 1, z: '%', p: 1,
      d: [['Unit tetap', -10, 0], ['Unit naik 5%', -5.5, 0], ['Unit naik 10%', -1, 0], ['Unit naik 15%', 3.5, 1], ['Unit naik 20%', 8, 1]],
      r: 'Titik impas: 1 ÷ 0,9 = 1,11. Biaya produk belum tersedia, jadi laba bisa turun walau pendapatan naik.' }
  ],
  suryamart: [
    { n: 'Media sosial', t: 'Belanja naik di setiap tingkat pengaruh media sosial', u: 'Rata-rata belanja per pelanggan, juta rupiah', f: 2, a: 'Rp',
      d: [['Tidak ada', 4.07, 0, '247 pelanggan'], ['Rendah', 4.22, 0, '249 pelanggan'], ['Sedang', 4.34, 0, '236 pelanggan'], ['Tinggi', 4.41, 1, '268 pelanggan']],
      r: 'Polanya menjanjikan, tetapi selang kepercayaan 95% masih menyentuh nol (−0,4% sampai +16,8%).' },
    { n: 'Total per kota', t: 'Bandung unggul dalam total pembelian', u: 'Jumlah pembelian per kota', f: 0,
      d: [['Bandung', 1260, 1, '180 pelanggan'], ['Makassar', 1195, 0, '177 pelanggan'], ['Jakarta', 1122, 0, '171 pelanggan'], ['Surabaya', 1117, 0, '167 pelanggan'], ['Medan', 1068, 0, '151 pelanggan'], ['Papua', 1009, 0, '154 pelanggan']],
      r: 'Bandung juga punya pelanggan terbanyak. Bandingkan dengan tombol "Per pelanggan".' },
    { n: 'Per pelanggan', t: 'Medan membeli paling sering per pelanggan', u: 'Rata-rata jumlah pembelian per pelanggan', f: 2,
      d: [['Medan', 7.07, 1, '151 pelanggan'], ['Bandung', 7, 0, '180 pelanggan'], ['Makassar', 6.75, 0, '177 pelanggan'], ['Surabaya', 6.69, 0, '167 pelanggan'], ['Jakarta', 6.56, 0, '171 pelanggan'], ['Papua', 6.55, 0, '154 pelanggan']],
      r: 'Peringkat berubah begitu jumlah pelanggan diperhitungkan. Selisih antarkota tidak signifikan (p = 0,61).' }
  ],
  sentimen: [
    { n: 'Perubahan label', t: 'Label netral turun dari 143 menjadi 19', u: 'Jumlah ulasan per label', f: 0, s: ['Kamus awal', 'Kamus diperluas'],
      d: [['Positif', 51, 174], ['Netral', 143, 19], ['Negatif', 3, 4]],
      r: 'Kamus awal hampir seluruhnya berbahasa Indonesia, sedangkan sebagian besar ulasan berbahasa Inggris.' },
    { n: 'Topik', t: 'Kopi dan suasana paling sering dibicarakan', u: 'Jumlah ulasan yang menyebut topik, dari 197 ulasan', f: 0,
      d: [['Kopi dan minuman', 99, 1], ['Tempat dan suasana', 94, 1], ['Pelayanan', 76, 0], ['Makanan', 71, 0], ['Harga', 34, 0], ['Parkir dan ruang', 31, 0]],
      r: 'Parkir disebut dalam 31 ulasan dan 29 di antaranya berlabel positif, jadi keluhannya mudah terlewat.' }
  ],
  pelatihan: [
    { n: 'Hasil pelatihan', t: 'USD 776 ribu habis untuk pelatihan yang tidak tuntas', u: 'Biaya pelatihan per hasil, ribu dolar AS', f: 0, a: 'USD ',
      d: [['Selesai', 416, 0, '737 karyawan'], ['Lulus', 398, 0, '709 karyawan'], ['Tidak selesai', 404, 1, '731 karyawan'], ['Gagal', 372, 1, '668 karyawan']],
      r: 'Biaya per orang hampir sama untuk semua hasil, jadi penghematan datang dari tingkat penyelesaian.' },
    { n: 'Program', t: 'Technical Skills paling rendah tingkat kelulusannya', u: 'Persentase peserta yang selesai atau lulus', f: 1, z: '%',
      d: [['Communication Skills', 54.3, 0, '633 peserta'], ['Customer Service', 53.5, 0, '540 peserta'], ['Leadership Development', 53.1, 0, '544 peserta'], ['Project Management', 47.7, 1, '585 peserta'], ['Technical Skills', 45.1, 1, '543 peserta']],
      r: 'Selisih antarprogram signifikan (p = 0,004), jadi dua program terbawah layak ditinjau lebih dulu.' },
    { n: 'Kepuasan', t: 'Skor tertinggi dan terendah datang dari divisi kecil', u: 'Rata-rata kepuasan, skala 1 sampai 5, divisi pilihan', f: 2,
      d: [['Safety', 3.5, 1, '8 orang'], ['Technology / IT', 3.38, 0, '21 orang'], ['Field Operations', 2.99, 0, '747 orang'], ['General Construction', 2.97, 0, '474 orang'], ['Wireless', 2.66, 0, '32 orang'], ['Corporate Operations', 2.5, 1, '2 orang']],
      r: 'Safety hanya 8 orang dan Corporate Operations 2 orang. Divisi besar berada di sekitar 3,0.' }
  ]
};
