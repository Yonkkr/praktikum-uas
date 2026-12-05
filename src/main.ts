import { createInterface } from "node:readline";
import { MAKS_JUMLAH_PER_ITEM, MENU } from "./menu";
import {
  catatTransaksi,
  hitungTotal,
  rekapHarian,
  tambahKeKeranjang,
  validasiJumlah,
  validasiMetode,
  validasiNomorMenu,
  validasiYaTidak,
} from "./kasir";
import {
  cetakRekap,
  cetakStruk,
  pesanError,
  pesanInfo,
  pesanSukses,
  tampilkanBanner,
  tampilkanKeranjang,
  tampilkanMenu,
  warna,
} from "./tampilan";
import { ItemKeranjang, Transaksi } from "./types";

// Menangani input yang sudah berakhir
class InputBerakhir extends Error {}

// Program utama
async function main(): Promise<void> {
  const rl = createInterface({ input: process.stdin });
  const input = rl[Symbol.asyncIterator]();
  const daftarTransaksi: Transaksi[] = [];

  // Membaca input pengguna
  async function tanya(teks: string): Promise<string> {
    process.stdout.write(warna.cyan(teks));

    const hasil = await input.next();
    if (hasil.done) throw new InputBerakhir();

    if (!process.stdin.isTTY) console.log(hasil.value);

    return hasil.value;
  }

  // Mengulang input sampai valid
  async function tanyaValid<T>(
    teks: string,
    validasi: (jawaban: string) => T | null,
    pesan: string
  ): Promise<T> {
    while (true) {
      const hasil = validasi(await tanya(teks));

      if (hasil !== null) return hasil;

      pesanError(pesan);
    }
  }

  try {
    tampilkanBanner();

    let pelangganLagi = true;

    while (pelangganLagi) {
      const keranjang: ItemKeranjang[] = [];
      let tambahLagi = true;

      // Memilih menu
      while (tambahLagi) {
        tampilkanMenu(MENU);

        const indeks = await tanyaValid(
          "Pilih nomor menu: ",
          (jawaban) => validasiNomorMenu(jawaban, MENU),
          `Menu tidak valid. Pilih 1-${MENU.length}.`
        );

        const jumlah = await tanyaValid(
          `Jumlah porsi (1-${MAKS_JUMLAH_PER_ITEM}): `,
          validasiJumlah,
          "Jumlah tidak valid."
        );

        tambahKeKeranjang(keranjang, MENU[indeks], jumlah);
        tampilkanKeranjang(keranjang);

        tambahLagi = await tanyaValid(
          "Tambah menu lagi? (y/n): ",
          validasiYaTidak,
          "Jawab y atau n."
        );
      }

      // Pembayaran
      const metode = await tanyaValid(
        "Metode bayar (1 = tunai, 2 = qris): ",
        validasiMetode,
        "Metode pembayaran tidak valid."
      );

      const total = hitungTotal(keranjang);
      const transaksi = catatTransaksi(
        daftarTransaksi,
        keranjang,
        total,
        metode
      );

      cetakStruk(transaksi);
      pesanSukses("Transaksi tercatat.");

      pelangganLagi = await tanyaValid(
        "Ada pelanggan lagi? (y/n): ",
        validasiYaTidak,
        "Jawab y atau n."
      );
    }
  } catch (error) {
    if (error instanceof InputBerakhir) {
      pesanInfo("\nInput berakhir. Transaksi belum dibayar tidak dicatat.");
    } else {
      throw error;
    }
  } finally {
    rl.close();
  }

  // Laporan penjualan harian
  const tanggal = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  cetakRekap(rekapHarian(daftarTransaksi), tanggal);
}

main();
