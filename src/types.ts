// Metode pembayaran
export type MetodeBayar = "tunai" | "qris";

// Data menu
export interface MenuItem {
  nama: string;
  harga: number;
  kategori: "satuan" | "paket";
  isi: number;
}

// Data keranjang
export interface ItemKeranjang {
  nama: string;
  harga: number;
  jumlah: number;
  isi: number;
}

// Data transaksi
export interface Transaksi {
  id: number;
  waktu: string;
  items: ItemKeranjang[];
  total: number;
  metode: MetodeBayar;
}

// Rekap penjualan harian
export interface RekapHarian {
  jumlahTransaksi: number;
  totalTunai: number;
  totalQris: number;
  totalPenjualan: number;
  totalPcs: number;
  rincianMenu: Record<string, number>;
}