# Dokumentasi Pengujian

Program kasir Xia Dimsum diuji dengan dua cara:

1. **Unit test** (`tests/kasir.test.ts`): menguji tiap function logika secara terpisah.
2. **Uji alur program** (`tests/cli.test.ts`): menjalankan program sungguhan, mengetik input otomatis, lalu memeriksa keluarannya.

Cara menjalankan semua pengujian:

```bash
npm test
```

Hasil pada saat dokumen ini disusun: **24 pengujian, 24 lulus, 0 gagal**. Pemeriksaan tipe (`npm run typecheck`) juga tanpa error.

## A. Pengujian function (unit test)

| ID | Function | Skenario | Jenis kondisi | Hasil yang diharapkan | Status |
|---|---|---|---|---|---|
| TC-01 | `MENU` | Harga 9 menu dibandingkan dengan banner pada laporan observasi | Normal | 9 item dengan harga sesuai banner | Lulus |
| TC-02 | `hitungTotal` | 3 Dimsum Ori + 1 Paket Mentai | Normal | 3 × 10.500 + 77.000 = Rp108.500 | Lulus |
| TC-03 | `hitungTotal` | Keranjang kosong | Khusus | Total 0 | Lulus |
| TC-04 | `tambahKeKeranjang` | Dimsum Ori 2 porsi lalu 3 porsi lagi | Data duplikat | Satu baris, jumlah 5 | Lulus |
| TC-05 | `tambahKeKeranjang` | Tiga menu berbeda | Normal | Tiga baris | Lulus |
| TC-06 | `validasiNomorMenu` | Input `"1"`, `"9"`, `" 3 "` | Normal dan batas | Indeks 0, 8, 2 | Lulus |
| TC-07 | `validasiNomorMenu` | Input `"0"`, `"10"`, `"-1"`, `"1.5"`, `"abc"`, kosong, spasi, `"2abc"` | Input tidak valid | `null` (ditolak) | Lulus |
| TC-08 | `validasiJumlah` | Input `"1"`, `"100"`, `" 7 "` | Batas bawah dan batas atas | 1, 100, 7 | Lulus |
| TC-09 | `validasiJumlah` | Input `"0"`, `"-2"`, `"1.5"`, `"abc"`, kosong, `"101"`, `"1e2"` | Input tidak valid | `null` (ditolak) | Lulus |
| TC-10 | `validasiMetode` | `"1"`, `"TUNAI"`, `"2"`, `" QRIS "` | Normal | `"tunai"` atau `"qris"` | Lulus |
| TC-11 | `validasiMetode` | `"3"`, `"kartu"`, kosong, `"0"` | Input tidak valid | `null` | Lulus |
| TC-12 | `validasiYaTidak` | `"y"`, `"YA"`, `"n"`, `"Tidak"`, `"mungkin"`, kosong | Normal dan tidak valid | true, true, false, false, null, null | Lulus |
| TC-13 | `catatTransaksi` | Dua transaksi berturut-turut | Normal | ID 1 dan 2, daftar berisi 2 transaksi | Lulus |
| TC-14 | `catatTransaksi` | Keranjang diubah setelah transaksi dicatat | Khusus | Riwayat transaksi tidak ikut berubah | Lulus |
| TC-15 | `rekapHarian` | Belum ada transaksi | Data tidak ditemukan | Semua nilai 0 dan rincian kosong | Lulus |
| TC-16 | `rekapHarian` | 3 transaksi: tunai 108.500, QRIS 30.000, tunai 13.500 | Normal (campuran) | Tunai 122.000, QRIS 30.000, total 152.000 | Lulus |
| TC-17 | `rekapHarian` | 3 Ori + 1 Paket + 2 Cheese | Normal | 3 + 16 + 2 = 21 pcs | Lulus |
| TC-18 | `rekapHarian` | Dimsum Ori dipesan di dua transaksi (3 dan 2 porsi) | Data duplikat lintas transaksi | Dimsum Ori 5 porsi, Dimsum Cheese 1 porsi | Lulus |
| TC-19 | `formatRupiah` | 10500, 0, 138500 | Normal dan batas | `Rp10.500`, `Rp0`, `Rp138.500` | Lulus |

## B. Pengujian alur program (dari ujung ke ujung)

| ID | Skenario | Jenis kondisi | Hasil yang diharapkan | Status |
|---|---|---|---|---|
| TC-E1 | Dua pelanggan: pelanggan 1 membeli 3 Ori + 1 Paket Mentai (tunai), pelanggan 2 membeli 2 Cheese (QRIS) | Normal | Total tunai Rp108.500, QRIS Rp30.000, total Rp138.500, 21 pcs | Lulus |
| TC-E2 | Input salah berturut-turut: nomor menu `abc`/`99`, jumlah `0`/`-1`/`x`, tambah lagi `q`, metode `9`/`kartu`, pelanggan lagi `maybe` | Input tidak valid | Setiap input salah menampilkan pesan error dan diminta ulang; transaksi akhirnya tercatat benar (2 Ori, QRIS Rp21.000) | Lulus |
| TC-E3 | Dimsum Ori dipesan 2 porsi lalu 3 porsi lagi dalam satu transaksi | Data duplikat | Satu baris `Dimsum Ori x5 = Rp52.500` | Lulus |
| TC-E4 | Tidak ada input sama sekali | Data tidak ditemukan | Pesan "Input berakhir" dan "Belum ada transaksi hari ini" | Lulus |
| TC-E5 | Input berhenti di tengah transaksi (sebelum dibayar) | Kondisi batas | Transaksi yang belum dibayar tidak dicatat; rekap kosong | Lulus |

## C. Contoh keluaran program (uji manual)

Input yang diketik: pelanggan 1 membeli 3 Dimsum Ori dan 1 Paket Mentai (bayar tunai); pelanggan 2 membeli 2 Dimsum Cheese (bayar QRIS). Berikut struk dan laporan harian yang dicetak (tampilan tanpa warna).

```
╭──────────────────────────────────────────────────────────╮
│                        XIA DIMSUM                        │
│                    Struk #1  ·  15.13                    │
├──────────────────────────────────────────────────────────┤
│ Dimsum Ori x3                                   Rp31.500 │
│ Paket Mentai (isi 16) x1                        Rp77.000 │
├──────────────────────────────────────────────────────────┤
│ TOTAL                                          Rp108.500 │
│ Metode bayar                                       TUNAI │
├──────────────────────────────────────────────────────────┤
│             Terima kasih, selamat menikmati!             │
╰──────────────────────────────────────────────────────────╯

╭──────────────────────────────────────────────────────────╮
│                        XIA DIMSUM                        │
│                    Struk #2  ·  15.13                    │
├──────────────────────────────────────────────────────────┤
│ Dimsum Cheese x2                                Rp30.000 │
├──────────────────────────────────────────────────────────┤
│ TOTAL                                           Rp30.000 │
│ Metode bayar                                        QRIS │
├──────────────────────────────────────────────────────────┤
│             Terima kasih, selamat menikmati!             │
╰──────────────────────────────────────────────────────────╯

╭──────────────────────────────────────────────────────────╮
│                 LAPORAN PENJUALAN HARIAN                 │
│                     3 Desember 2026                      │
├──────────────────────────────────────────────────────────┤
│ Jumlah transaksi : 2                                     │
│ Total pcs terjual: 21 pcs                                │
├──────────────────────────────────────────────────────────┤
│ Rincian porsi per menu                                   │
│   Dimsum Ori                                     3 porsi │
│   Paket Mentai (isi 16)                          1 porsi │
│   Dimsum Cheese                                  2 porsi │
├──────────────────────────────────────────────────────────┤
│ Total tunai      : Rp108.500                             │
│ Total QRIS       : Rp30.000                              │
│ Tunai ████████████████░░░░ 78%                           │
│ QRIS  ████░░░░░░░░░░░░░░░░ 22%                           │
├──────────────────────────────────────────────────────────┤
│ TOTAL PENJUALAN  : Rp138.500                             │
╰──────────────────────────────────────────────────────────╯
```

Pemeriksaan manual: 3 × 10.500 + 77.000 = 108.500 (tunai); 2 × 15.000 = 30.000 (QRIS); 108.500 + 30.000 = 138.500; pcs = 3 + 16 + 2 = 21; komposisi tunai 108.500 / 138.500 = 78%.

## D. Catatan

- Pengujian dilakukan pada Node.js 22 dengan `tsx`. Jika kelompok menjalankan ulang di komputer sendiri dan ingin melampirkan bukti, ganti isi bagian C dengan tangkapan layar terminal masing-masing.
- Validasi dengan mitra (pemilik Xia Dimsum) dicatat terpisah di `docs/validasi-mitra.md`.
