# Portfolio — Alwi Arfan Solin

Situs portfolio statis tanpa build step (`index.html`, `styles.css`, `script.js`, dan `assets/`), siap dipasang langsung ke **GitHub Pages** (`https://alwiarfan.github.io/portfolio/`).

## Struktur File

- `index.html` — Struktur halaman sekaligus **pusat data konten (`window.PORTFOLIO_DATA`)** di bagian atas file.
- `styles.css` — Variabel warna, tipografi, tata letak grid editorial, dan mode tampilan (*Kertas / Malam*, *Lega / Ringkas*, *Lengkap / 1 Baris*).
- `script.js` — Perender konten dari `PORTFOLIO_DATA`, tombol salin email, jam WIB Bandar Lampung, dan panel *Tampilan*.
- `assets/` — Foto profil dan gambar dokumentasi proyek.

## Cara Mengubah atau Menambah Konten (30 Detik)

Buka `index.html` dan edit objek `window.PORTFOLIO_DATA` di bagian atas `<body>` (tanpa menyentuh markup HTML atau CSS):

1. **Menambah pekerjaan baru:** Tambahkan objek baru di urutan paling atas array `experience`:
   ```js
   {
     endpoint: "GET /perjalanan/nama-perusahaan",
     period: "2026 – Sekarang",
     role: "Backend Engineer",
     organization: "Nama Perusahaan",
     stack: "Python · PostgreSQL · REST API",
     primary: true,
     oneLiner: "Ringkasan satu kalimat untuk mode tampilan 1 Baris.",
     problem: "Masalah atau kebutuhan awal yang dihadapi.",
     built: "Sistem atau solusi teknis yang dibangun.",
     outcome: "Hasil nyata yang dicapai."
   }
   ```
   *(Ubah `primary: false` pada pengalaman lama jika ingin penanda aksen berpindah ke posisi terbaru.)*

2. **Menambah proyek baru:** Tambahkan objek ke array `projects` dengan memilih salah satu `layout`:
   - `"featured"` — Kartu sorotan penuh dengan garis atas aksen Nila dan gambar lebar.
   - `"split"` — Dua kolom berdampingan (teks di kiri, gambar di kanan).
   - `"compact"` — Baris tipografi ringkas tanpa gambar.

## Cara Deploy ke GitHub Pages (`alwiarfan.github.io/portfolio`)

Salin `index.html`, `styles.css`, `script.js`, dan isi `assets/` ke folder repositori lokal `portfolio` yang terhubung ke GitHub, lalu jalankan:

```powershell
git status
git add index.html styles.css script.js assets
git commit -m "Redesign portfolio with editorial layout and data-driven sections"
git push origin main
```

*(Catatan: jika branch utama repositori lama memakai `master` atau `gh-pages`, ganti `main` sesuai nama branch yang aktif di menu **Settings → Pages** repositori GitHub Anda.)*
