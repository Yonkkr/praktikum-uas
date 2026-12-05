// tampilan.ts
import { hitungTotal } from "./kasir";
import { ItemKeranjang, MenuItem, RekapHarian, Transaksi } from "./types";

const LEBAR = 58;
const pakaiWarna = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;

// Warna ANSI
const bungkus = (kode: string, teks: string): string =>
  pakaiWarna ? `\x1b[${kode}m${teks}\x1b[0m` : teks;

export const warna = {
  tebal: (teks: string) => bungkus("1", teks),
  redup: (teks: string) => bungkus("2", teks),
  merah: (teks: string) => bungkus("31", teks),
  hijau: (teks: string) => bungkus("32", teks),
  kuning: (teks: string) => bungkus("33", teks),
  cyan: (teks: string) => bungkus("36", teks),
};

// Alat bantu format
export const formatRupiah = (angka: number): string =>
  "Rp" + angka.toLocaleString("id-ID");

// Mengabaikan kode warna ANSI agar panjang teks asli tetap akurat
const panjangTampil = (teks: string): number =>
  teks.replace(/\x1b\[[0-9;]*m/g, "").length;

function bar(persen: number, panjang = 20): string {
  const isi = Math.round((persen / 100) * panjang);
  return "█".repeat(isi) + "░".repeat(panjang - isi);
}

// Pembentuk kotak
const garisAtas = () => "╭" + "─".repeat(LEBAR) + "╮";
const garisPemisah = () => "├" + "─".repeat(LEBAR) + "┤";
const garisBawah = () => "╰" + "─".repeat(LEBAR) + "╯";

function baris(isi = ""): string {
  const sisa = Math.max(0, LEBAR - 2 - panjangTampil(isi));
  return `│ ${isi}${" ".repeat(sisa)} │`;
}

function barisTengah(isi: string): string {
  const total = Math.max(0, LEBAR - 2 - panjangTampil(isi));
  const kiri = Math.floor(total / 2);
  return `│ ${" ".repeat(kiri)}${isi}${" ".repeat(total - kiri)} │`;
}

function barisDuaKolom(kiri: string, kanan: string): string {
  const spasi = Math.max(1, LEBAR - 2 - panjangTampil(kiri) - panjangTampil(kanan));
  return baris(`${kiri}${" ".repeat(spasi)}${kanan}`);
}

// Pesan status
export const pesanError = (teks: string): void => console.log(warna.merah("  ✗ " + teks));
export const pesanSukses = (teks: string): void => console.log(warna.hijau("  ✓ " + teks));
export const pesanInfo = (teks: string): void => console.log(warna.redup(teks));

// Tampilan utama
export function tampilkanBanner(): void {
  console.log(warna.kuning(garisAtas()));
  console.log(warna.kuning(barisTengah(warna.tebal("KASIR XIA DIMSUM"))));
  console.log(warna.kuning(barisTengah("Program kasir CLI · Kelompok 3 · TRPL")));
  console.log(warna.kuning(garisBawah()));
}

export function tampilkanMenu(menu: MenuItem[]): void {
  console.log("\n" + garisAtas());
  console.log(barisTengah(warna.tebal("DAFTAR MENU XIA DIMSUM")));

  let kategoriSebelumnya = "";
  menu.forEach((item, indeks) => {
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

export function tampilkanKeranjang(keranjang: ItemKeranjang[]): void {
  console.log(warna.cyan("\nIsi keranjang saat ini:"));
  for (const item of keranjang) {
    console.log(`  • ${item.nama} x${item.jumlah} = ${formatRupiah(item.harga * item.jumlah)}`);
  }
  console.log(warna.redup(`  Subtotal sementara: ${formatRupiah(hitungTotal(keranjang))}`));
}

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

export function cetakRekap(rekap: RekapHarian, tanggal: string): void {
  console.log("\n" + garisAtas());
  console.log(barisTengah(warna.tebal("LAPORAN PENJUALAN HARIAN")));
  console.log(barisTengah(warna.redup(tanggal)));
  console.log(garisPemisah());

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

  // Grafik persentase metode pembayaran
  const persenTunai =
    rekap.totalPenjualan === 0 ? 0 : Math.round((rekap.totalTunai / rekap.totalPenjualan) * 100);
  const persenQris = 100 - persenTunai;

  console.log(baris(`Tunai ${warna.hijau(bar(persenTunai))} ${persenTunai}%`));
  console.log(baris(`QRIS  ${warna.cyan(bar(persenQris))} ${persenQris}%`));
  console.log(garisPemisah());

  console.log(baris(warna.tebal(`TOTAL PENJUALAN  : ${formatRupiah(rekap.totalPenjualan)}`)));
  console.log(garisBawah());
}