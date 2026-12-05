# Batasan Masalah dan Problem Statement

Bagian ini melengkapi Laporan Hasil Observasi (komponen "batasan masalah" pada rubrik). Salin bagian "Teks untuk laporan" ke laporan sebagai **bagian I. Batasan Masalah**.

## Teks untuk laporan

### I. Batasan Masalah

Agar pengembangan aplikasi kasir fokus pada kebutuhan yang ditemukan saat observasi, ruang lingkup program dibatasi sebagai berikut:

1. Program dibuat dengan TypeScript dan dikembangkan melalui Visual Studio Code. Fungsi utamanya dijalankan melalui Terminal (CLI), dan kelompok menambahkan tampilan antarmuka web (frontend) pada file `src/index.html` agar kasir lebih mudah menggunakannya.
2. Menu dan harga mengikuti banner gerobak Xia Dimsum yang terbaca jelas pada foto survei, yaitu 4 menu satuan dan 5 paket dimsum isi 16. Menu lain yang tidak terlihat jelas tidak dimasukkan.
3. Metode pembayaran yang didukung hanya tunai dan QRIS, sesuai metode yang digunakan mitra. Pembayaran QRIS hanya dicatat sebagai metode pembayaran; program tidak terhubung dengan sistem pembayaran QRIS yang sebenarnya.
4. Fungsi program terbatas pada pencatatan transaksi per pelanggan, perhitungan total (harga × jumlah), dan rekap penjualan harian (total tunai, total QRIS, total pcs, dan jumlah porsi per menu).
5. Program tidak menghitung uang kembalian, diskon, pajak, atau stok bahan.
6. Data transaksi disimpan sementara di memori selama program berjalan. Data tidak disimpan ke database atau file sehingga hilang ketika program ditutup.
7. Jumlah pesanan untuk satu jenis menu dibatasi 1 sampai 100 porsi per input untuk mencegah kesalahan pengetikan.
8. Program digunakan oleh satu kasir pada satu perangkat, untuk satu lokasi usaha.

## Problem statement

Xia Dimsum berjualan di pinggir jalan (Jl. Sigura-gura dan Jl. Veteran) dengan penjualan lebih dari 200 pcs per hari, tetapi pembeli menyusut karena banyaknya pesaing. Pelaku usaha menyatakan membutuhkan pengembangan teknologi. Dari tiga kebutuhan yang teridentifikasi (digital marketing, aplikasi kasir, inovasi varian produk), kelompok memilih aplikasi kasir digital sebagai solusi yang dapat dibangun dengan kemampuan pemrograman dasar.

Masalah yang diselesaikan: rekap total tunai dan total QRIS per hari serta laporan penjualan harian perlu dihitung dari transaksi yang banyak. Program kasir otomatis menghitung total tiap transaksi dan merekap penjualan harian sehingga lebih cepat dan lebih kecil kemungkinan salah hitung.

## Input, proses, output

| Komponen | Isi |
|---|---|
| Input | Nomor menu, jumlah porsi, metode pembayaran (tunai atau QRIS), jawaban y/n untuk menambah menu atau pelanggan baru |
| Proses | Validasi input, menambah item ke keranjang (menu yang sama digabung), menghitung total transaksi (harga × jumlah), mencatat transaksi, merekap penjualan harian |
| Output | Struk per transaksi, serta laporan harian: jumlah transaksi, total pcs, rincian porsi per menu, total tunai, total QRIS, dan total penjualan |

## Catatan untuk kelompok

Pada laporan observasi, bagian G sudah memuat input, proses, dan output. Dua hal tambahan di atas yang perlu dimasukkan ke laporan adalah **batasan masalah** dan, bila perlu, kalimat **problem statement** yang menghubungkan masalah mitra dengan solusi program.
