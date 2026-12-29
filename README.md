# Desa Wisata Curug Lestari

Website promosi wisata terpusat untuk **Desa Wisata Curug Lestari** (studi kasus kaki Gunung Halimun, Jawa Barat). Dibangun sebagai satu portal resmi yang memudahkan calon wisatawan mengenal destinasi, melihat galeri foto/video, mengecek rute di Google Maps, menghitung estimasi biaya kunjungan, serta menghubungi pengelola Pokdarwis.

## Demo & Repository
- **Production URL (Vercel):** https://desa-wisata-curug-lestari.vercel.app
- **Repository GitHub (Public):** https://github.com/perlex21/desa-wisata-curug-lestari
- **Desain UI/UX (Google Stitch):** https://stitch.google.com/projects/11464267845293516431

## Fitur Utama (8 Fitur)
1. **Home** — Hero banner, statistik desa wisata, sorotan 4 destinasi utama dengan filter kategori & modal detail, paket wisata pilihan, serta testimoni pengunjung.
2. **Tentang Kami** — Profil desa & pengelolaan Pokdarwis, visi & misi, daftar 6 fasilitas umum, dan tata tertib etika wisata.
3. **Foto Galery** — Galeri responsif dengan filter kategori (`Semua`, `Air Terjun`, `Camping`, `Kuliner`, `Spot Foto`) dan **Lightbox Preview** interaktif (Next/Prev/Esc).
4. **Video Galery** — Banner video promosi utama + grid video cuplikan dengan modal pemutar YouTube (`lazy-loaded`).
5. **Google Map** — Embed Google Maps interaktif, 4 titik koordinat destinasi yang bisa diklik, panduan rute dari Tangerang/Jakarta/Bogor, dan tarif parkir.
6. **Kontak** — Informasi kontak resmi Pokdarwis, formulir pesan/reservasi dengan validasi sisi klien + integrasi WhatsApp, dan accordion **FAQ**.
7. **Kalkulator Estimasi Biaya Kunjungan** *(Bonus)* — Perhitungan otomatis tiket/paket, sewa tenda, dan parkir beserta tombol kirim estimasi ke WhatsApp.
8. **Modal Detail Destinasi** *(Bonus)* — Menampilkan fasilitas, jam buka, harga tiket, tips berkunjung, dan tombol langsung ke titik peta.

## Struktur Proyek
```text
desa-wisata-curug-lestari/
├── index.html                  # Halaman utama (6 bagian + modal interaktif)
├── tailwind.config.js          # Token warna, tipografi & radius dari Google Stitch DESIGN.md
├── vercel.json                 # Konfigurasi hosting statis Vercel
├── css/
│   └── styles.css              # Gaya kustom, hero scrim, animasi modal, reduced-motion
├── js/
│   ├── data.js                 # Data destinasi, paket, galeri, video, rute, FAQ
│   └── app.js                  # Logika filter, lightbox, video modal, peta, kalkulator, form
├── assets/
│   └── images/                 # Aset foto lokal teroptimasi
└── docs/
    ├── PRD.md                  # Dokumen Product Requirements Document
    ├── ARENA_AI_PROMPT.md      # Prompt siap pakai untuk implementasi/reproduksi di Arena AI
    └── LAPORAN_PEMBUATAN_WEBSITE.md  # Laporan lengkap pembuatan website
```

## Cara Menjalankan Lokal
1. Clone repository ini atau buka foldernya di VS Code.
2. Jalankan menggunakan extension **Live Server**, atau buka langsung `index.html` di browser.

## Catatan
Nama desa wisata, alamat detail, nomor kontak, dan tarif merupakan **data studi kasus fiktif** untuk kebutuhan tugas mata kuliah Teknik Informatika — Universitas Muhammadiyah Tangerang (UMT).

---
Disusun oleh **Muhammad Firli Zakaria** (24552010130 — IF Semester 5, Kelas C2, UMT).
