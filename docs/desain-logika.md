# Desain Logika Solusi

Dokumen ini berisi flowchart dan pseudocode program kasir Xia Dimsum. Keduanya sudah disesuaikan dengan kode di folder `src/`.

## 1. Flowchart

Flowchart ditulis dengan Mermaid, sehingga tampil otomatis sebagai gambar di GitHub dan di pratinjau Markdown VS Code (ekstensi "Markdown Preview Mermaid Support"). Versi gambar siap pakai untuk laporan dan slide ada di `docs/flowchart-kasir.png`.

```mermaid
flowchart TD
    A([Mulai]) --> B[Tampilkan menu]
    B --> C[/Input nomor menu/]
    C --> D{Menu valid?}
    D -- Tidak --> E[Tampilkan pesan error] --> C
    D -- Ya --> F[/Input jumlah porsi/]
    F --> G{Jumlah valid, 1 sampai 100?}
    G -- Tidak --> H[Tampilkan pesan error] --> F
    G -- Ya --> I[Tambah ke keranjang]
    I --> J{Tambah menu lagi?}
    J -- Ya --> B
    J -- Tidak --> K[/Input metode bayar/]
    K --> L{Metode valid?}
    L -- Tidak --> M[Tampilkan pesan error] --> K
    L -- Ya --> N[Hitung total dan catat transaksi]
    N --> O[Cetak struk]
    O --> P{Ada pelanggan lagi?}
    P -- Ya --> B
    P -- Tidak --> Q[Rekap harian dan cetak laporan]
    Q --> R([Selesai])
```

Catatan: pertanyaan "Tambah menu lagi?" dan "Ada pelanggan lagi?" juga divalidasi (hanya menerima y/n) dan diulang jika salah. Validasi itu tidak digambar agar flowchart tetap ringkas.

## 2. Struktur data

| Nama | Tipe | Fungsi |
|---|---|---|
| `MENU` | Array of object `{ nama, harga, kategori, isi }` | Daftar 9 menu dari banner. `isi` = pcs per porsi (satuan 1, paket 16) |
| `keranjang` | Array of object `{ nama, harga, jumlah, isi }` | Pesanan satu pelanggan yang sedang dilayani |
| `daftarTransaksi` | Array of object `{ id, waktu, items, total, metode }` | Semua transaksi hari ini |
| `rekap.rincianMenu` | Object (kamus) `nama menu -> jumlah porsi` | Menghitung porsi terjual per menu |

Alasan pemilihan:

- **Array of object** dipakai karena data menu, keranjang, dan transaksi berulang dengan atribut yang sama, dan urutannya penting (nomor menu = urutan array).
- **Object sebagai kamus** dipakai untuk rincian per menu karena kita mencari dan menambah berdasarkan nama menu.
- Nama, harga, dan isi disalin ke keranjang agar riwayat transaksi tidak berubah jika harga menu diubah kemudian.

## 3. Pembagian function

| Function | File | Tanggung jawab | Parameter | Return |
|---|---|---|---|---|
| `validasiNomorMenu` | `kasir.ts` | Memeriksa nomor menu | teks input, daftar menu | indeks array atau `null` |
| `validasiJumlah` | `kasir.ts` | Memeriksa jumlah porsi | teks input | angka atau `null` |
| `validasiMetode` | `kasir.ts` | Memeriksa metode bayar | teks input | `"tunai"`, `"qris"`, atau `null` |
| `validasiYaTidak` | `kasir.ts` | Memeriksa jawaban y/n | teks input | `true`, `false`, atau `null` |
| `tambahKeKeranjang` | `kasir.ts` | Menambah item, menggabungkan menu yang sama | keranjang, menu, jumlah | tidak ada |
| `hitungTotal` | `kasir.ts` | Menghitung total transaksi | keranjang | total (angka) |
| `catatTransaksi` | `kasir.ts` | Menyimpan transaksi | daftar transaksi, keranjang, total, metode | transaksi baru |
| `rekapHarian` | `kasir.ts` | Merekap penjualan hari ini | daftar transaksi | objek rekap |
| `formatRupiah` | `tampilan.ts` | Mengubah angka ke format Rp | angka | teks |
| `tampilkanMenu`, `tampilkanKeranjang`, `cetakStruk`, `cetakRekap` | `tampilan.ts` | Mencetak tampilan ke terminal | data yang ditampilkan | tidak ada |
| `main` | `main.ts` | Mengatur alur program | tidak ada | tidak ada |

Logika (`kasir.ts`) sengaja dipisah dari tampilan (`tampilan.ts`) dan alur input (`main.ts`) agar logika bisa diuji sendiri tanpa mengetik di terminal.

## 4. Pseudocode

```
KAMUS
  MENU            : array of { nama, harga, kategori, isi }   // 9 menu dari banner
  MAKS_JUMLAH     : 100
  keranjang       : array of { nama, harga, jumlah, isi }
  daftarTransaksi : array of { id, waktu, items, total, metode }

FUNCTION validasiNomorMenu(input, menu) -> indeks atau null
  teks <- hapus spasi di awal dan akhir input
  jika teks bukan rangkaian digit maka kembalikan null
  nomor <- ubah teks menjadi angka
  jika nomor < 1 atau nomor > panjang(menu) maka kembalikan null
  kembalikan nomor - 1

FUNCTION validasiJumlah(input) -> angka atau null
  teks <- hapus spasi di awal dan akhir input
  jika teks bukan rangkaian digit maka kembalikan null
  jumlah <- ubah teks menjadi angka
  jika jumlah < 1 atau jumlah > MAKS_JUMLAH maka kembalikan null
  kembalikan jumlah

FUNCTION validasiMetode(input) -> "tunai" / "qris" / null
  teks <- huruf kecil dari input tanpa spasi tepi
  jika teks = "1" atau "tunai" maka kembalikan "tunai"
  jika teks = "2" atau "qris"  maka kembalikan "qris"
  kembalikan null

FUNCTION validasiYaTidak(input) -> true / false / null
  teks <- huruf kecil dari input tanpa spasi tepi
  jika teks = "y" atau "ya"      maka kembalikan true
  jika teks = "n" atau "tidak"   maka kembalikan false
  kembalikan null

PROCEDURE tambahKeKeranjang(keranjang, item, jumlah)
  untuk setiap baris di keranjang
    jika baris.nama = item.nama maka
      baris.jumlah <- baris.jumlah + jumlah
      selesai
  tambahkan { item.nama, item.harga, jumlah, item.isi } ke keranjang

FUNCTION hitungTotal(keranjang) -> angka
  total <- 0
  untuk setiap baris di keranjang
    total <- total + (baris.harga x baris.jumlah)
  kembalikan total

FUNCTION catatTransaksi(daftarTransaksi, keranjang, total, metode) -> transaksi
  transaksiBaru <- { id: panjang(daftarTransaksi) + 1,
                     waktu: jam sekarang,
                     items: salinan keranjang,
                     total: total,
                     metode: metode }
  tambahkan transaksiBaru ke daftarTransaksi
  kembalikan transaksiBaru

FUNCTION rekapHarian(daftarTransaksi) -> rekap
  rekap <- { jumlahTransaksi: panjang(daftarTransaksi),
             totalTunai: 0, totalQris: 0, totalPenjualan: 0,
             totalPcs: 0, rincianMenu: kosong }
  untuk setiap t di daftarTransaksi
    jika t.metode = "tunai" maka rekap.totalTunai <- rekap.totalTunai + t.total
    selain itu                    rekap.totalQris  <- rekap.totalQris  + t.total
    rekap.totalPenjualan <- rekap.totalPenjualan + t.total
    untuk setiap baris di t.items
      rekap.totalPcs <- rekap.totalPcs + (baris.jumlah x baris.isi)
      rekap.rincianMenu[baris.nama] <- rekap.rincianMenu[baris.nama] + baris.jumlah
  kembalikan rekap

PROGRAM utama
  daftarTransaksi <- []
  ULANGI                                    // satu putaran = satu pelanggan
    keranjang <- []
    ULANGI                                  // satu putaran = satu jenis menu
      tampilkanMenu(MENU)
      ulangi tanya nomor sampai validasiNomorMenu(nomor, MENU) bukan null
        (jika null: cetak pesan error)
      ulangi tanya jumlah sampai validasiJumlah(jumlah) bukan null
        (jika null: cetak pesan error)
      tambahKeKeranjang(keranjang, MENU[indeks], jumlah)
      tampilkanKeranjang(keranjang)
      ulangi tanya "tambah menu lagi?" sampai validasiYaTidak bukan null
    SAMPAI jawaban tambah menu lagi = false

    ulangi tanya metode sampai validasiMetode(metode) bukan null
      (jika null: cetak pesan error)
    total <- hitungTotal(keranjang)
    transaksi <- catatTransaksi(daftarTransaksi, keranjang, total, metode)
    cetakStruk(transaksi)
    ulangi tanya "ada pelanggan lagi?" sampai validasiYaTidak bukan null
  SAMPAI jawaban ada pelanggan lagi = false

  cetakRekap(rekapHarian(daftarTransaksi))
```

Penanganan khusus: jika input terminal berakhir di tengah jalan (misalnya Ctrl+D), program berhenti dengan rapi. Transaksi yang belum dibayar tidak dicatat, dan rekap dari transaksi yang sudah dibayar tetap ditampilkan.
