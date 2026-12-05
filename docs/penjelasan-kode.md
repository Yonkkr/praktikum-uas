# Penjelasan Kode dan Pertanggungjawaban Function

Dokumen ini menjelaskan fungsi setiap file dan setiap function pada program kasir Xia Dimsum, beserta alasan desainnya.

## 1. Gambaran umum

```
main.ts  ->  mengatur alur dan membaca input keyboard
   |-- kasir.ts    -> logika: validasi, keranjang, total, transaksi, rekap
   |-- tampilan.ts -> mencetak tampilan ke terminal
   |-- menu.ts     -> data menu dan harga
   |-- types.ts    -> bentuk (tipe) semua data
   '-- index.html  -> tampilan web
```

Prinsip yang dipakai: **satu function, satu tugas**, dan **logika dipisah dari tampilan**.

## 2. Fungsi tiap file

| File | Fungsi | Berisi |
|---|---|---|
| `src/types.ts` | Mendefinisikan bentuk data | `MetodeBayar`, `MenuItem`, `ItemKeranjang`, `Transaksi`, `RekapHarian` |
| `src/menu.ts` | Menyimpan data menu | Array `MENU` (9 menu), konstanta `MAKS_JUMLAH_PER_ITEM` |
| `src/kasir.ts` | Logika inti | 4 function validasi, `tambahKeKeranjang`, `hitungTotal`, `catatTransaksi`, `rekapHarian` |
| `src/tampilan.ts` | Tampilan terminal | Pewarna, pembentuk kotak, `tampilkanBanner`, `tampilkanMenu`, `tampilkanKeranjang`, `cetakStruk`, `cetakRekap`, `formatRupiah` |
| `src/main.ts` | Program utama | `main`, `tanya`, `tanyaSampaiValid` |
| `src/index.html` | Membuat tampilan web (frontend) kasir | Tampilan website kasir |

## 3. Function di `kasir.ts` (logika inti)

| Function | Tugas | Parameter | Return | Alasan desain |
|---|---|---|---|---|
| `validasiNomorMenu` | Memeriksa nomor menu | teks input, daftar menu | indeks array atau `null` | Nomor di layar mulai dari 1, array mulai dari 0, jadi hasilnya dikurangi 1. Regex `/^\d+$/` menolak `1.5`, `-1`, `2abc` |
| `validasiJumlah` | Memeriksa jumlah porsi | teks input | angka atau `null` | Hanya bilangan bulat 1 sampai 100 yang diterima, mencegah salah ketik |
| `validasiMetode` | Memeriksa metode bayar | teks input | `"tunai"`, `"qris"`, atau `null` | Mendukung angka (1, 2) dan kata, tanpa peduli huruf besar atau kecil |
| `validasiYaTidak` | Memeriksa jawaban y atau n | teks input | `true`, `false`, atau `null` | Jawaban "tidak" (`false`) harus dibedakan dari jawaban salah (`null`), jadi pemanggil memakai `!== null` |
| `tambahKeKeranjang` | Menambah menu ke keranjang | keranjang, menu, jumlah | tidak ada (`void`) | Menu yang sama digabung agar struk tidak berisi baris ganda |
| `hitungTotal` | Menghitung total harga | keranjang | angka | Perulangan `for...of` menjumlahkan `harga x jumlah` |
| `catatTransaksi` | Menyimpan transaksi | daftar transaksi, keranjang, total, metode | transaksi baru | Keranjang disalin agar riwayat tidak berubah jika keranjang diubah kemudian |
| `rekapHarian` | Membuat bahan laporan harian | daftar transaksi | objek rekap | Perulangan bersarang: luar menelusuri transaksi, dalam menelusuri isi transaksi. 1 paket dihitung 16 pcs |

## 4. Function di `tampilan.ts`

| Function | Tugas |
|---|---|
| `warna` (tebal, redup, merah, hijau, kuning, cyan) | Memberi warna teks dengan kode ANSI. Otomatis mati jika keluaran bukan terminal atau `NO_COLOR` diisi |
| `formatRupiah` | Mengubah `10500` menjadi `Rp10.500` |
| `panjangTampil` | Menghitung panjang teks yang terlihat, mengabaikan kode warna, agar kotak tetap rata |
| `bar` | Membuat grafik batang teks dari persentase (untuk komposisi tunai dan QRIS) |
| `garisAtas`, `garisPemisah`, `garisBawah`, `baris`, `barisTengah`, `barisDuaKolom` | Membentuk kotak: garis dan baris isi dengan lebar tetap |
| `pesanError`, `pesanSukses`, `pesanInfo` | Mencetak pesan berwarna |
| `tampilkanBanner` | Banner pembuka |
| `tampilkanMenu` | Daftar menu, dikelompokkan menjadi satuan dan paket |
| `tampilkanKeranjang` | Isi keranjang dan subtotal sementara |
| `cetakStruk` | Struk satu transaksi |
| `cetakRekap` | Laporan harian, termasuk kasus belum ada transaksi |

Semua function di file ini hanya **mencetak**. Tidak ada yang mengubah data transaksi.

## 5. Function di `main.ts`

| Function | Tugas | Catatan |
|---|---|---|
| `main` | Mengatur seluruh alur program | `async` karena harus menunggu pengguna mengetik. Dua `while` bersarang: luar untuk pelanggan, dalam untuk menu |
| `tanya` | Menampilkan pertanyaan dan menunggu satu baris jawaban | `await` menunggu input selesai. Melempar `InputBerakhir` jika input habis |
| `tanyaSampaiValid` | Mengulang pertanyaan sampai jawaban lolos validasi | Memakai generic `<T>` agar bisa dipakai untuk angka, metode bayar, dan ya atau tidak |

## 6. Konsep TypeScript yang dipakai

| Konsep | Contoh | Lokasi |
|---|---|---|
| Variabel dan tipe data | `const total: number`, `interface MenuItem` | semua file |
| Operator dan ekspresi | `baris.harga * baris.jumlah`, `nomor - 1` | `kasir.ts` |
| Seleksi kondisi | `if`, `else` pada validasi dan rekap tunai atau QRIS | `kasir.ts` |
| Perulangan | `for...of` pada hitung total, `while` pada alur pelanggan dan menu | `kasir.ts`, `main.ts` |
| Array dan object | `MENU` (array of object), `rincianMenu` (object sebagai kamus) | `menu.ts`, `kasir.ts` |
| Function dengan parameter dan return | `hitungTotal(keranjang): number` | `kasir.ts` |
| Union type | `type MetodeBayar = "tunai" \| "qris"` | `types.ts` |
| Generic | `tanyaSampaiValid<T>` | `main.ts` |
| async dan await | `await tanya(...)` | `main.ts` |

## 7. Contoh eksekusi

Input: `1`, `3`, `y`, `6`, `1`, `n`, `1`.

| Langkah | Yang terjadi |
|---|---|
| Pilih `1` | `validasiNomorMenu("1", MENU)` mengembalikan `0` (Dimsum Ori) |
| Jumlah `3` | `validasiJumlah("3")` mengembalikan `3` |
| Tambah | `tambahKeKeranjang` mengisi keranjang: Dimsum Ori x3 |
| `y` | `validasiYaTidak("y")` mengembalikan `true`, perulangan dalam berlanjut |
| Pilih `6`, jumlah `1` | Keranjang kini berisi Dimsum Ori x3 dan Paket Mentai x1 |
| `n` | Perulangan dalam berhenti |
| Bayar `1` | `validasiMetode("1")` mengembalikan `"tunai"` |
| Total | `hitungTotal` = 3 x 10.500 + 77.000 = **108.500** |
| Catat | `catatTransaksi` menyimpan transaksi #1 dan struk dicetak |
