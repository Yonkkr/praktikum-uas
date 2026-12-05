# Persiapan Presentasi dan Demo UAS

Komponen "Pemahaman dan Penguasaan Individu" bernilai 25%. Dosen dapat meminta **siapa pun** menjelaskan kode, memprediksi keluaran, atau mengubah kode langsung di VS Code. Semua anggota perlu menguasai seluruh program, bukan hanya bagiannya sendiri.

## 1. Usulan alur presentasi

| No | Bagian | Isi singkat | Pembicara (isi sendiri) |
|---|---|---|---|
| 1 | Profil mitra | Xia Dimsum, lokasi, jam buka, metode bayar; tampilkan foto survei | |
| 2 | Masalah dan kebutuhan | Penjualan menurun karena saingan; tiga kebutuhan; mengapa memilih aplikasi kasir | |
| 3 | Input, proses, output, dan batasan | Tabel IPO dan daftar batasan masalah | |
| 4 | Desain logika | Flowchart dan alasan memilih array of object serta pembagian function | |
| 5 | Demo program | Dua pelanggan (tunai dan QRIS), satu input salah, lalu laporan harian | |
| 6 | Pengujian | Tabel test case, jalankan `npm test` | |
| 7 | Validasi mitra | Foto demo ke pelaku usaha dan tanggapan mitra | |
| 8 | Kontribusi anggota | Pembagian kerja dan riwayat commit (`git shortlog -sn`) | |

Latih demo sampai lancar, dan siapkan terminal yang sudah terbuka di folder proyek.

## 2. Penjelasan kode per bagian

Pelajari urutan ini sambil membuka file di VS Code.

1. **`types.ts`**: mendefinisikan bentuk data. `interface` adalah cetakan objek, `MetodeBayar` adalah union type yang hanya boleh `"tunai"` atau `"qris"`.
2. **`menu.ts`**: `MENU` adalah array of object. Nomor menu di layar = indeks array + 1. Jumlah pcs per porsi disimpan di `isi` (satuan 1, paket 16).
3. **`kasir.ts`**: semua logika.
   - `validasi*`: mengembalikan nilai bersih, atau `null` bila input salah.
   - `tambahKeKeranjang`: mencari menu yang sama di keranjang; kalau ada, jumlahnya ditambah.
   - `hitungTotal`: perulangan `for` yang menjumlahkan `harga × jumlah`.
   - `catatTransaksi`: membuat objek transaksi, menyimpannya, lalu mengembalikannya.
   - `rekapHarian`: perulangan bersarang; `if` memisahkan tunai dan QRIS.
4. **`tampilan.ts`**: hanya mencetak (`console.log`), tidak menghitung.
5. **`main.ts`**: dua `while` bersarang. Putaran luar = pelanggan, putaran dalam = menu. `tanyaSampaiValid` mengulang pertanyaan sampai jawaban lolos validasi.

## 3. Pertanyaan yang mungkin diajukan dosen

| Pertanyaan | Inti jawaban |
|---|---|
| Mengapa pakai array of object untuk menu? | Data berulang dengan atribut sama (nama, harga, isi), dan urutannya dipakai sebagai nomor menu |
| Mengapa `rincianMenu` berupa object, bukan array? | Dicari dan ditambah berdasarkan nama menu, jadi object (kamus) lebih langsung |
| Mengapa function validasi mengembalikan `null`? | Untuk membedakan "input salah" dari nilai valid, termasuk nilai valid `false` pada `validasiYaTidak` |
| Mengapa `catatTransaksi` menyalin keranjang (`map` dan `...baris`)? | Agar keranjang yang diubah kemudian tidak mengubah riwayat transaksi (diuji di TC-14) |
| Mengapa logika dipisah dari tampilan? | Logika bisa diuji tanpa mengetik di terminal, dan tiap function punya satu tanggung jawab |
| Apa beda `for...of` dan `while` di program ini? | `for...of` untuk menelusuri isi array yang sudah ada; `while` untuk mengulang sampai pengguna memilih berhenti |
| Mengapa menu yang sama digabung di keranjang? | Agar struk dan rekap tidak berisi baris ganda untuk menu yang sama (diuji di TC-04) |
| Apa fungsi `async` dan `await` di `main.ts`? | Program harus menunggu pengguna mengetik jawaban; `await` menunggu satu baris input selesai sebelum lanjut |
| Apa yang terjadi bila jumlah diisi `0` atau `abc`? | `validasiJumlah` mengembalikan `null`, pesan error tampil, dan pertanyaan diulang |
| Apa batasan program ini? | Lihat `docs/batasan-masalah.md`: data hanya di memori, QRIS hanya dicatat, tanpa kembalian |

## 4. Latihan memprediksi keluaran

Coba jawab dulu sebelum memeriksa.

| Soal | Jawaban |
|---|---|
| `validasiNomorMenu("5", MENU)` | `4` (nomor 5 = indeks 4) |
| `validasiJumlah("101")` | `null` (melebihi batas 100) |
| `validasiMetode("QRIS")` | `"qris"` |
| Keranjang: 2 Dimsum Ori dan 1 Dimsum Cheese. Berapa `hitungTotal`? | 2 × 10.500 + 15.000 = `36000` |
| Keranjang: Ori 2 porsi, lalu Ori 3 porsi lagi. Berapa baris dan jumlahnya? | 1 baris, jumlah `5` |
| Satu transaksi tunai berisi 2 Paket Cheese. Berapa `totalPcs` dan `totalTunai` pada rekap? | `32` pcs dan `172000` |

## 5. Latihan modifikasi sederhana

Dosen bisa meminta perubahan langsung. Latih tiap anggota mengerjakannya sendiri (tanpa menyalin jawaban), lalu jalankan `npm test` untuk memeriksa.

| Permintaan | File yang diubah | Petunjuk |
|---|---|---|
| Ubah harga Dimsum Ori menjadi 11.000 | `menu.ts` | Ubah angka `harga`. Tes TC-01 akan gagal karena data uji masih memakai harga lama; jelaskan alasannya |
| Tambah menu baru | `menu.ts` | Tambah satu objek di `MENU`. Nomor menu dan tampilan menyesuaikan otomatis karena memakai panjang array |
| Ubah batas jumlah dari 100 menjadi 50 | `menu.ts` | Ubah `MAKS_JUMLAH_PER_ITEM`; pesan di layar ikut berubah |
| Tampilkan jumlah transaksi QRIS saja | `kasir.ts`, `tampilan.ts` | Tambah satu penghitung di `rekapHarian` dan cetak di `cetakRekap` |
| Tambah pilihan pembayaran baru | `types.ts`, `kasir.ts` | Ubah `MetodeBayar` dan `validasiMetode`. Perhatikan `rekapHarian`: bagian `else` saat ini dianggap QRIS, jadi harus diubah |
| Tambah uang kembalian untuk tunai | `kasir.ts`, `main.ts` | Buat function baru `hitungKembalian(total, uangDiterima)` dengan return, lalu panggil di `main` |

## 6. Daftar periksa sebelum hari UAS

- [ ] Semua anggota bisa menjalankan `npm install` dan `npm start` di laptop masing-masing.
- [ ] `npm test` menampilkan semua pengujian lulus.
- [ ] Repository GitHub berisi kode, README, dan dokumen, dengan riwayat commit dari semua anggota.
- [ ] Batasan masalah sudah ditambahkan ke laporan observasi.
- [ ] Foto dan formulir validasi mitra sudah dilengkapi (`docs/validasi-mitra.md`).
- [ ] Flowchart bisa dijelaskan tanpa membaca.
- [ ] Teknis pengumpulan luaran dari dosen sudah dicek.
