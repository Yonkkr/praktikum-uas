# Panduan Git dan GitHub untuk Kelompok

Rubrik menilai penggunaan version control secara wajar dan **kontribusi tiap anggota yang dapat ditelusuri**. Jumlah commit bukan dasar utama, tetapi riwayat harus menunjukkan proses, bukan satu commit di akhir.

## 1. Persiapan (dilakukan sekali oleh satu orang)

1. Buat repository baru di GitHub, misalnya `kasir-xia-dimsum`. Pilih Private jika dosen tidak meminta publik, lalu undang semua anggota (Settings, Collaborators).
2. Di komputer ketua, dari folder proyek:

```bash
git init
git branch -M main
git remote add origin https://github.com/<username>/kasir-xia-dimsum.git
git add .
git commit -m "menambahkan kerangka proyek, dokumen desain, dan laporan observasi"
git push -u origin main
```

3. Anggota lain:

```bash
git clone https://github.com/<username>/kasir-xia-dimsum.git
cd kasir-xia-dimsum
npm install
```

Pastikan tiap anggota sudah mengatur identitas Git di komputernya supaya commit tercatat atas namanya:

```bash
git config --global user.name "Nama Lengkap"
git config --global user.email "email-yang-dipakai-di-github@contoh.com"
```

## 2. Alur kerja harian

```bash
git pull                       # ambil perubahan terbaru sebelum mulai
# ... edit kode ...
npm test                       # pastikan tes masih lulus
git add src/kasir.ts           # tambahkan file yang diubah
git commit -m "menambahkan fungsi hitung total"
git push
```

Aturan sederhana:

- Satu commit untuk satu perubahan yang jelas, dengan pesan singkat yang menggambarkan perubahan (contoh dari rubrik: "menambahkan fungsi pencarian barang", "memperbaiki validasi input").
- Jalankan `git pull` sebelum mulai mengedit agar tidak bentrok dengan pekerjaan teman.
- Jangan edit file yang sama pada waktu yang sama. Pembagian per file di bawah membantu hal ini.

## 3. Usulan pembagian tugas dan commit

Pembagian ini hanya usulan. Sesuaikan dengan kesepakatan kelompok, tetapi pastikan **tiap anggota punya commit nyata pada bagian yang ia pahami dan bisa jelaskan**.

| Anggota | Bagian | File | Contoh pesan commit |
|---|---|---|---|
| Anggota 1 | Data menu dan tipe data, fungsi keranjang dan total | `src/types.ts`, `src/menu.ts`, `hitungTotal` dan `tambahKeKeranjang` di `src/kasir.ts` | "menambahkan data menu dari banner", "menambahkan fungsi hitung total", "menggabungkan menu yang sama di keranjang" |
| Anggota 2 | Validasi input dan alur program utama | fungsi `validasi*` di `src/kasir.ts`, `src/main.ts` | "menambahkan validasi nomor menu", "memperbaiki validasi jumlah", "menambahkan pilihan metode bayar" |
| Anggota 3 | Pencatatan, rekap, tampilan, dokumentasi | `catatTransaksi` dan `rekapHarian` di `src/kasir.ts`, `src/tampilan.ts`, `docs/`, `README.md` | "menambahkan pencatatan transaksi", "menambahkan rekap harian", "menambahkan dokumentasi pengujian" |

Kode di folder `src/` adalah rujukan yang sudah berjalan. Gunakan sebagai bahan belajar, bukan untuk diunggah sekaligus. Supaya riwayat commit jujur dan kalian benar-benar paham kodenya (pemahaman individu bernilai 25%):

1. Commit pertama berisi dokumen saja (laporan observasi, `docs/desain-logika.md`).
2. Tiap anggota membaca bagian yang dibagikan, lalu menulis atau mengetik ulang bagiannya sendiri di VS Code dengan gaya dan nama variabel yang ia pahami.
3. Commit setiap kali satu fungsi selesai atau diperbaiki, pada saat itu juga, bukan dikumpulkan lalu diunggah di akhir.
4. Lakukan modifikasi nyata (misalnya tambah menu, ubah batas jumlah, ubah pesan error) dan commit sebagai perubahan tersendiri.

Riwayat commit adalah bukti proses, jadi harus mencerminkan pengerjaan yang sebenarnya.

## 4. Memeriksa riwayat

```bash
git log --oneline --graph      # ringkasan riwayat
git shortlog -sn               # jumlah commit per anggota
```

Tangkapan layar hasil `git shortlog -sn` dan halaman Insights, Contributors di GitHub bisa dilampirkan sebagai bukti kontribusi.

## 5. Masalah yang sering muncul

| Masalah | Solusi |
|---|---|
| `git push` ditolak ("rejected, fetch first") | Jalankan `git pull`, selesaikan konflik bila ada, lalu `git push` lagi |
| Commit tercatat atas nama orang lain | Periksa `git config user.name` dan `user.email` di komputer yang dipakai |
| Folder `node_modules` ikut terunggah | Pastikan `.gitignore` ada (sudah disediakan), lalu `git rm -r --cached node_modules` |
