// tampilan.ts
// ============================================================================
// FUNGSI FILE : Semua yang berhubungan dengan TAMPILAN di terminal: banner,
//               daftar menu, keranjang, struk, dan laporan harian.
// ALASAN      : Tampilan dipisah dari logika (kasir.ts). Function di sini hanya
//               mencetak dan tidak mengubah data, sehingga perubahan desain
//               tidak berisiko merusak perhitungan.
// WARNA       : Memakai kode warna ANSI. Warna otomatis dimatikan jika keluaran
//               bukan terminal (misalnya saat pengujian otomatis) atau jika
//               variabel lingkungan NO_COLOR diisi, supaya teks tetap bersih.
// DIPAKAI OLEH: main.ts
// ============================================================================

import { hitungTotal } from "./kasir";
import { ItemKeranjang, MenuItem, RekapHarian, Transaksi } from "./types";

// Lebar bagian dalam kotak (jumlah karakter antara garis kiri dan kanan).
const LEBAR = 58;

// ----------------------------------------------------------------------------
// BAGIAN 1: WARNA
// ----------------------------------------------------------------------------

// Warna hanya dipakai jika program berjalan di terminal sungguhan.
const pakaiWarna = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;

/** Membungkus teks dengan kode warna ANSI jika warna aktif. */
function bungkus(kode: string, teks: string): string {
  return pakaiWarna ? `\x1b[${kode}m${teks}\x1b[0m` : teks;
}

/** Kumpulan pewarna teks. Contoh pemakaian: warna.merah("Error"). */
export const warna = {
  tebal: (teks: string): string => bungkus("1", teks),
  redup: (teks: string): string => bungkus("2", teks),
  merah: (teks: string): string => bungkus("31", teks),
  hijau: (teks: string): string => bungkus("32", teks),
  kuning: (teks: string): string => bungkus("33", teks),
  cyan: (teks: string): string => bungkus("36", teks),
};

// ----------------------------------------------------------------------------
// BAGIAN 2: ALAT BANTU FORMAT
// ----------------------------------------------------------------------------

/**
 * Mengubah angka menjadi format rupiah.
 * @param angka Nilai dalam rupiah.
 * @returns Teks berformat, contoh: 10500 -> "Rp10.500".
 */
export function formatRupiah(angka: number): string {
  return "Rp" + angka.toLocaleString("id-ID");
}

/**
 * Menghitung panjang teks yang TERLIHAT di layar, dengan mengabaikan kode
 * warna ANSI. Diperlukan agar kotak tetap rata walaupun teksnya berwarna.
 */
function panjangTampil(teks: string): number {
  return teks.replace(/\x1b\[[0-9;]*m/g, "").length;
}

/**
 * Membuat grafik batang teks dari sebuah persentase.
 * @param persen Nilai 0 sampai 100.
 * @param panjang Jumlah karakter batang (bawaan 20).
 * @returns Contoh: bar(75, 20) -> 15 blok penuh dan 5 blok kosong.
 */
function bar(persen: number, panjang: number = 20): string {
  const isi = Math.round((persen / 100) * panjang);
  return "█".repeat(isi) + "░".repeat(panjang - isi);
}

// ----------------------------------------------------------------------------
// BAGIAN 3: PEMBENTUK KOTAK
// Setiap function mengembalikan SATU baris teks (string) sepanjang LEBAR + 2.
// ----------------------------------------------------------------------------

/** Garis atas kotak. */
function garisAtas(): string {
  return "╭" + "─".repeat(LEBAR) + "╮";
}

/** Garis pemisah di tengah kotak. */
function garisPemisah(): string {
  return "├" + "─".repeat(LEBAR) + "┤";
}

/** Garis bawah kotak. */
function garisBawah(): string {
  return "╰" + "─".repeat(LEBAR) + "╯";
}

/** Satu baris isi, rata kiri, diberi garis kiri dan kanan. */
function baris(isi: string = ""): string {
  const sisa = LEBAR - 2 - panjangTampil(isi);
  return "│ " + isi + " ".repeat(Math.max(0, sisa)) + " │";
}

/** Satu baris isi, rata tengah. */
function barisTengah(isi: string): string {
  const total = Math.max(0, LEBAR - 2 - panjangTampil(isi));
  const kiri = Math.floor(total / 2);
  return "│ " + " ".repeat(kiri) + isi + " ".repeat(total - kiri) + " │";
}

/** Satu baris dengan teks di kiri dan teks lain di kanan (misalnya nama dan harga). */
function barisDuaKolom(kiri: string, kanan: string): string {
  const spasi = Math.max(1, LEBAR - 2 - panjangTampil(kiri) - panjangTampil(kanan));
  return baris(kiri + " ".repeat(spasi) + kanan);
}

// ----------------------------------------------------------------------------
// BAGIAN 4: PESAN
// ----------------------------------------------------------------------------

/** Mencetak pesan kesalahan input (warna merah). */
export function pesanError(teks: string): void {
  console.log(warna.merah("  ✗ " + teks));
}

/** Mencetak pesan berhasil (warna hijau). */
export function pesanSukses(teks: string): void {
  console.log(warna.hijau("  ✓ " + teks));
}

/** Mencetak pesan informasi biasa (warna redup). */
export function pesanInfo(teks: string): void {
  console.log(warna.redup(teks));
}

// ----------------------------------------------------------------------------
// BAGIAN 5: TAMPILAN UTAMA
// ----------------------------------------------------------------------------

/** Mencetak banner pembuka program. */
export function tampilkanBanner(): void {
  console.log(warna.kuning(garisAtas()));
  console.log(warna.kuning(barisTengah(warna.tebal("KASIR XIA DIMSUM"))));
  console.log(warna.kuning(barisTengah("Program kasir CLI · Kelompok 3 · TRPL")));
  console.log(warna.kuning(garisBawah()));
}

/**
 * Mencetak daftar menu, dikelompokkan menjadi menu satuan dan paket.
 * @param menu Daftar menu yang ditampilkan. Nomor tampil = indeks + 1.
 */
export function tampilkanMenu(menu: MenuItem[]): void {
  console.log("\n" + garisAtas());
  console.log(barisTengah(warna.tebal("DAFTAR MENU XIA DIMSUM")));

  let kategoriSebelumnya = "";
  menu.forEach((item, indeks) => {
    // Cetak judul kelompok setiap kali kategori berganti.
    if (item.kategori !== kategoriSebelumnya) {
      console.log(garisPemisah());
      console.log(baris(warna.cyan(item.kategori === "satuan" ? "MENU SATUAN" : "PAKET ISI 16")));
      kategoriSebelumnya = item.kategori;
    }
    const nomor = String(indeks + 1).padStart(2, " ");
    console.log(barisDuaKolom(`${nomor}. ${item.nama}`, formatRupiah(item.harga)));
  });

  console.log(garisBawah());
}

/**
 * Mencetak isi keranjang pelanggan beserta subtotal sementara.
 * @param keranjang Keranjang yang sedang diisi.
 */
export function tampilkanKeranjang(keranjang: ItemKeranjang[]): void {
  console.log(warna.cyan("\nIsi keranjang saat ini:"));
  for (const item of keranjang) {
    const subtotal = item.harga * item.jumlah;
    console.log(`  • ${item.nama} x${item.jumlah} = ${formatRupiah(subtotal)}`);
  }
  console.log(warna.redup(`  Subtotal sementara: ${formatRupiah(hitungTotal(keranjang))}`));
}

/**
 * Mencetak struk satu transaksi.
 * @param transaksi Transaksi yang baru dicatat.
 */
export function cetakStruk(transaksi: Transaksi): void {
  console.log("\n" + garisAtas());
  console.log(barisTengah(warna.tebal("XIA DIMSUM")));
  console.log(barisTengah(warna.redup(`Struk #${transaksi.id}  ·  ${transaksi.waktu}`)));
  console.log(garisPemisah());
  for (const item of transaksi.items) {
    console.log(barisDuaKolom(`${item.nama} x${item.jumlah}`, formatRupiah(item.harga * item.jumlah)));
  }
  console.log(garisPemisah());
  console.log(barisDuaKolom(warna.tebal("TOTAL"), warna.tebal(formatRupiah(transaksi.total))));
  console.log(barisDuaKolom("Metode bayar", transaksi.metode.toUpperCase()));
  console.log(garisPemisah());
  console.log(barisTengah(warna.hijau("Terima kasih, selamat menikmati!")));
  console.log(garisBawah());
}

/**
 * Mencetak laporan penjualan harian.
 * @param rekap   Hasil function rekapHarian.
 * @param tanggal Tanggal laporan yang sudah berformat teks.
 */
export function cetakRekap(rekap: RekapHarian, tanggal: string): void {
  console.log("\n" + garisAtas());
  console.log(barisTengah(warna.tebal("LAPORAN PENJUALAN HARIAN")));
  console.log(barisTengah(warna.redup(tanggal)));
  console.log(garisPemisah());

  // Kasus khusus: belum ada transaksi sama sekali.
  if (rekap.jumlahTransaksi === 0) {
    console.log(baris("Belum ada transaksi hari ini."));
    console.log(garisBawah());
    return;
  }

  console.log(baris(`Jumlah transaksi : ${rekap.jumlahTransaksi}`));
  console.log(baris(`Total pcs terjual: ${rekap.totalPcs} pcs`));
  console.log(garisPemisah());

  console.log(baris(warna.cyan("Rincian porsi per menu")));
  for (const nama in rekap.rincianMenu) {
    console.log(barisDuaKolom(`  ${nama}`, `${rekap.rincianMenu[nama]} porsi`));
  }
  console.log(garisPemisah());

  console.log(baris(`Total tunai      : ${formatRupiah(rekap.totalTunai)}`));
  console.log(baris(`Total QRIS       : ${formatRupiah(rekap.totalQris)}`));

  // Grafik batang komposisi metode pembayaran.
  const persenTunai =
    rekap.totalPenjualan === 0 ? 0 : Math.round((rekap.totalTunai / rekap.totalPenjualan) * 100);
  const persenQris = 100 - persenTunai;
  console.log(baris(`Tunai ${warna.hijau(bar(persenTunai))} ${persenTunai}%`));
  console.log(baris(`QRIS  ${warna.cyan(bar(persenQris))} ${persenQris}%`));
  console.log(garisPemisah());

  console.log(baris(warna.tebal(`TOTAL PENJUALAN  : ${formatRupiah(rekap.totalPenjualan)}`)));
  console.log(garisBawah());
}
