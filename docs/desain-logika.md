## Pseudocode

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
