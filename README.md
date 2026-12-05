# Kasir Xia Dimsum

Aplikasi kasir berbasis CLI (Terminal) dengan TypeScript untuk UMKM **Xia Dimsum**.
Proyek UAS Project Based Learning, mata kuliah Dasar Pemrograman, Teknologi Rekayasa Perangkat Lunak (TRPL), Universitas Brawijaya.

## Identitas Kelompok

**Kelompok 3**

| Nama | NIM |
|---|---|
| Ginanjar Budi Bayu Santoso | 264140807111034 |
| Mohammad Davino Revikasyahmulya P | 264140807111038 |
| Muhammad Fatih Al Hafizhi | 264140807111005 |

## Profil Singkat Mitra

| | |
|---|---|
| Nama usaha | Xia Dimsum |
| Jenis | UMKM kuliner (dimsum, berjualan dengan gerobak) |
| Lokasi | Jl. Sigura-gura (sejak 2022) dan Jl. Veteran (sejak 2023) |
| Jam operasional | 08.00 - 16.00 |
| Metode pembayaran | Tunai dan QRIS |
| Penjualan | Lebih dari 200 pcs per hari |

Survei onsite dan wawancara dilakukan pada 5 November 2026. Hasil lengkap ada di Laporan Hasil Observasi UMKM Kelompok 3.

## Permasalahan

Penjualan Xia Dimsum menurun dan pembeli menyusut karena banyaknya pesaing. Pelaku usaha menyatakan membutuhkan pengembangan teknologi. Dari tiga kebutuhan yang teridentifikasi (digital marketing, aplikasi kasir digital, inovasi varian produk), kelompok memilih **aplikasi kasir digital** untuk membantu pencatatan transaksi harian dan rekap total tunai dan QRIS.

## Solusi yang Dikembangkan

Program kasir CLI yang:

- menampilkan 9 menu dan harga sesuai banner gerobak (4 satuan, 5 paket isi 16),
- menerima pesanan beberapa menu dalam satu transaksi (menu yang sama otomatis digabung),
- memvalidasi setiap input (nomor menu, jumlah 1-100, metode bayar, jawaban y/n),
- menghitung total transaksi dan mencetak struk,
- mencatat metode bayar tunai atau QRIS,
- membuat laporan penjualan harian: jumlah transaksi, total pcs, porsi per menu, total tunai, total QRIS, dan total penjualan.

Selain versi terminal, kelompok menambahkan tampilan web (frontend) pada `src/index.html`.

Batasan program ada di [`docs/batasan-masalah.md`](docs/batasan-masalah.md).

## Cara Menjalankan Program

Kebutuhan: [Node.js](https://nodejs.org) versi 18 atau lebih baru, dan Visual Studio Code.

```bash
# 1. Unduh proyek
git clone <url-repository>
cd kasir-xia-dimsum

# 2. Pasang dependensi (sekali saja)
npm install

# 3. Jalankan program
npm start
```

Ikuti petunjuk di terminal. Contoh alur: pilih nomor menu, isi jumlah porsi, pilih `n` jika tidak menambah menu, pilih metode bayar (1 = tunai, 2 = qris), lalu pilih `n` pada "Ada pelanggan lagi?" untuk melihat laporan harian.

Perintah lain:

| Perintah | Fungsi |
|---|---|
| `npm test` | Menjalankan seluruh pengujian (24 test case) |
| `npm run typecheck` | Memeriksa kesalahan tipe TypeScript |
| `NO_COLOR=1 npm start` | Menjalankan program tanpa warna (jika terminal tidak mendukung warna) |

### Menjalankan tampilan web (frontend)

Kebutuhan: Python (untuk menjalankan server lokal sederhana).

```bash
# 1. Pasang dependensi (sekali saja)
npm install

# 2. Jalankan server lokal dari folder utama proyek
py -m http.server 5500
```

Lalu buka alamat berikut di browser:

```
http://localhost:5500/src/index.html
```

Untuk menghentikan server, tekan `Ctrl + C` di terminal. Perintah `py` untuk Windows; di macOS atau Linux gunakan `python3 -m http.server 5500`.

## Struktur Proyek

```
kasir-xia-dimsum/
├── src/
│   ├── types.ts      # tipe data (MenuItem, ItemKeranjang, Transaksi, RekapHarian)
│   ├── menu.ts       # data menu dan harga dari banner
│   ├── kasir.ts      # logika: validasi, keranjang, total, catat transaksi, rekap
│   ├── tampilan.ts   # tampilan terminal: menu, struk, laporan
│   ├── main.ts       # program utama (alur input dan perulangan)
│   └── index.html    # tampilan web (frontend)
├── tests/
│   ├── kasir.test.ts # pengujian function
│   └── cli.test.ts   # pengujian alur program
└── docs/
    ├── batasan-masalah.md
    ├── penjelasan-kode.md      # fungsi tiap file dan function, alasan desain
    ├── desain-logika.md        # flowchart dan pseudocode
    ├── flowchart-kasir.png     # gambar flowchart untuk laporan dan slide
    ├── pengujian.md            # test case dan hasilnya
    ├── validasi-mitra.md       # formulir validasi ke mitra
    ├── panduan-git.md
    └── persiapan-presentasi.md
```

## Konsep TypeScript yang Diterapkan

| Konsep | Contoh di kode |
|---|---|
| Variabel dan tipe data | `const total: number`, `interface MenuItem` |
| Operator dan ekspresi | `baris.harga * baris.jumlah`, `nomor - 1` |
| Seleksi kondisi | `if`, `else` pada validasi dan rekap tunai/QRIS |
| Perulangan | `for` pada hitung total, `while` pada alur pelanggan dan menu |
| Array dan Object | `MENU` (array of object), `rincianMenu` (object sebagai kamus) |
| Function dengan parameter dan return | `hitungTotal(keranjang): number`, `validasiJumlah(input): number \| null` |
| Union type | `type MetodeBayar = "tunai" \| "qris"` |

## Desain Logika, Pengujian, dan Validasi

- Penjelasan setiap function: [`docs/penjelasan-kode.md`](docs/penjelasan-kode.md)
- Flowchart dan pseudocode: [`docs/desain-logika.md`](docs/desain-logika.md)
- Test case dan hasil: [`docs/pengujian.md`](docs/pengujian.md)
- Validasi ke mitra: [`docs/validasi-mitra.md`](docs/validasi-mitra.md)

## Kontribusi Anggota

Kontribusi tiap anggota dapat dilihat pada riwayat commit (`git shortlog -sn`). Isi tabel berikut sesuai pembagian kelompok:

| Anggota | Bagian yang dikerjakan |
|---|---|
| Ginanjar Budi Bayu Santoso | |
| Mohammad Davino Revikasyahmulya P | |
| Muhammad Fatih Al Hafizhi | |
