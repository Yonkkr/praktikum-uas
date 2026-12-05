import { MAKS_JUMLAH_PER_ITEM } from "./menu";
import { ItemKeranjang, MenuItem, MetodeBayar, RekapHarian, Transaksi } from "./types";

// Validasi nomor menu
export function validasiNomorMenu(input: string, menu: MenuItem[]): number | null {
  const nomor = input.trim();
  if (!/^\d+$/.test(nomor)) return null;
  const hasil = Number(nomor);
  if (hasil < 1 || hasil > menu.length) return null;
  return hasil - 1;
}

// Validasi jumlah pesanan
export function validasiJumlah(input: string): number | null {
  const jumlah = input.trim();
  if (!/^\d+$/.test(jumlah)) return null;
  const hasil = Number(jumlah);
  if (hasil < 1 || hasil > MAKS_JUMLAH_PER_ITEM) return null;

  return hasil;
}

// Validasi metode pembayaran
export function validasiMetode(input: string): MetodeBayar | null {
  const teks = input.trim().toLowerCase();
  if (teks === "1" || teks === "tunai") return "tunai";
  if (teks === "2" || teks === "qris") return "qris";
  return null;
}

// Validasi jawaban ya atau tidak
export function validasiYaTidak(input: string): boolean | null {
  const teks = input.trim().toLowerCase();
  if (teks === "y" || teks === "ya") return true;
  if (teks === "n" || teks === "tidak") return false;
  return null;
}

// Menambahkan pesanan ke keranjang
export function tambahKeKeranjang(
  keranjang: ItemKeranjang[],
  item: MenuItem,
  jumlah: number
): void {
  const baris = keranjang.find((b) => b.nama === item.nama);

  if (baris) {
    baris.jumlah += jumlah;
  } else {
    keranjang.push({
      nama: item.nama,
      harga: item.harga,
      jumlah,
      isi: item.isi
    });
  }
}

// Menghitung total belanja
export function hitungTotal(keranjang: ItemKeranjang[]): number {
  return keranjang.reduce(
    (total, item) => total + item.harga * item.jumlah,
    0
  );
}

// Mencatat transaksi
export function catatTransaksi(
  daftarTransaksi: Transaksi[],
  keranjang: ItemKeranjang[],
  total: number,
  metode: MetodeBayar
): Transaksi {
  const transaksiBaru: Transaksi = {
    id: daftarTransaksi.length + 1,
    waktu: new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    }),
    items: keranjang.map((item) => ({ ...item })),
    total,
    metode
  };

  daftarTransaksi.push(transaksiBaru);
  return transaksiBaru;
}

// Membuat rekap penjualan harian
export function rekapHarian(daftarTransaksi: Transaksi[]): RekapHarian {
  const rekap: RekapHarian = {
    jumlahTransaksi: daftarTransaksi.length,
    totalTunai: 0,
    totalQris: 0,
    totalPenjualan: 0,
    totalPcs: 0,
    rincianMenu: {}
  };

  for (const transaksi of daftarTransaksi) {
    if (transaksi.metode === "tunai") {
      rekap.totalTunai += transaksi.total;
    } else {
      rekap.totalQris += transaksi.total;
    }

    rekap.totalPenjualan += transaksi.total;

    for (const item of transaksi.items) {
      rekap.totalPcs += item.jumlah * item.isi;
      rekap.rincianMenu[item.nama] =
        (rekap.rincianMenu[item.nama] ?? 0) + item.jumlah;
    }
  }

  return rekap;
}
