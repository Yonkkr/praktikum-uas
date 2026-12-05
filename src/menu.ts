import { MenuItem } from "./types";

// Daftar menu Xia Dimsum
export const MENU: MenuItem[] = [
  // Menu satuan
  { nama: "Dimsum Ori", harga: 10500, kategori: "satuan", isi: 3 },
  { nama: "Dimsum Mentai", harga: 13500, kategori: "satuan", isi: 3 },
  { nama: "Dimsum Cheese", harga: 15000, kategori: "satuan", isi: 3 },
  { nama: "Dimsum Tartar", harga: 15000, kategori: "satuan", isi: 3 },

  // Menu paket
  { nama: "Paket Ori (isi 16)", harga: 60500, kategori: "paket", isi: 16 },
  { nama: "Paket Mentai (isi 16)", harga: 77000, kategori: "paket", isi: 16 },
  { nama: "Paket Cheese (isi 16)", harga: 86000, kategori: "paket", isi: 16 },
  { nama: "Paket Mix Cheese & Mentai (isi 16)", harga: 82000, kategori: "paket", isi: 16 },
  { nama: "Paket Mix Mentai & Ori (isi 16)", harga: 68000, kategori: "paket", isi: 16 },
];

// Batas maksimal jumlah pesanan
export const MAKS_JUMLAH_PER_ITEM = 100;