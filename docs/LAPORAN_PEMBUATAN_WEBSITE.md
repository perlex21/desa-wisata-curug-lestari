# LAPORAN PEMBUATAN WEBSITE PROMOSI
## **DESA WISATA CURUG LESTARI**

---

### Identitas Penyusun

| Keterangan | Data |
|---|---|
| **Nama Mahasiswa** | Muhammad Firli Zakaria |
| **NIM** | 24552010130 |
| **Program Studi** | Teknik Informatika |
| **Semester / Kelas** | Semester 5 / Kelas C2 |
| **Perguruan Tinggi** | Universitas Muhammadiyah Tangerang (UMT) |
| **Mata Kuliah** | Kecerdasan Buatan |
| **Dosen Pengampu** | Agung Wibowo, S.Kom., M.Kom. |
| **Tanggal Penyusunan** | 29 Desember 2026 |

---

### Tautan Proyek

| Komponen | Tautan / Status |
|---|---|
| **Website Live (Vercel)** | https://desa-wisata-curug-lestari.vercel.app |
| **Rancangan UI/UX (Google Stitch)** | https://stitch.google.com/projects/11464267845293516431 |
| **Repository GitHub (Public)** | https://github.com/perlex21/desa-wisata-curug-lestari |
| **Dokumen PRD** | `docs/PRD.md` |
| **Prompt Arena AI** | `docs/ARENA_AI_PROMPT.md` |

---

## BAB I — PENDAHULUAN

### 1.1 Latar Belakang & Studi Kasus
Sebuah desa wisata memiliki beberapa potensi destinasi menarik yang saling melengkapi, meliputi **air terjun**, **tempat camping**, **wisata kuliner**, dan **lokasi foto alam**. Namun, informasi mengenai destinasi tersebut belum tersedia secara terpusat sehingga calon wisatawan kesulitan memperoleh informasi lengkap mengenai deskripsi, dokumentasi visual, lokasi peta, rute akses, harga tiket, jam operasional, hingga kontak pengelola resmi.

Sebagai solusi atas permasalahan tersebut, dirancang dan dibangun website promosi terpusat bertajuk **Desa Wisata Curug Lestari** *(studi kasus ekowisata fiktif di kaki Gunung Halimun, Kecamatan Pamijahan, Kabupaten Bogor, Jawa Barat)*.

### 1.2 Tujuan Pembuatan
1. Menyediakan satu portal web promosi wisata yang terpusat, informatif, dan mudah diakses melalui smartphone maupun desktop.
2. Menyusun perencanaan produk sistematis dalam bentuk dokumen **PRD (Product Requirements Document)**.
3. Merancang sistem desain dan antarmuka UI/UX terstruktur menggunakan **Google Stitch**.
4. Mengimplementasikan website responsif dan interaktif berdasarkan PRD dan rancangan desain.
5. Menyimpan source code pada repository **GitHub (Public)** dan mempublikasikan website secara online menggunakan **Vercel**.

### 1.3 Ruang Lingkup Fitur (8 Fitur)
Proyek ini melampaui syarat minimal 5 fitur ide dengan menyediakan **6 fitur utama berbasis halaman** dan **2 fitur interaktif tambahan**:
1. **Home** — Hero banner, statistik desa wisata, kartu 4 destinasi dengan filter kategori, paket wisata pilihan, dan testimoni pengunjung.
2. **Tentang Kami** — Profil desa & pengelolaan Pokdarwis, visi & misi, 6 fasilitas umum, dan tata tertib etika wisata.
3. **Foto Galery** — Galeri foto responsif dengan filter kategori dan fitur **Lightbox Preview** (Next/Prev/Esc).
4. **Video Galery** — Banner video promosi utama + daftar video cuplikan dengan modal pemutar YouTube (*lazy-loaded*).
5. **Google Map** — Embed Google Maps interaktif, 4 titik koordinat destinasi yang dapat diklik, panduan rute dari Tangerang/Jakarta/Bogor, dan tarif parkir.
6. **Kontak** — Kontak resmi Pokdarwis, formulir kirim pesan/reservasi dengan validasi sisi klien + opsi langsung ke WhatsApp, dan accordion **FAQ**.
7. **Kalkulator Estimasi Biaya Kunjungan *(Bonus)*** — Perhitungan real-time tiket/paket, jumlah pengunjung, sewa tenda, dan parkir beserta fitur bagikan estimasi ke WhatsApp.
8. **Modal Detail Destinasi *(Bonus)*** — Menampilkan jam buka, harga tiket, fasilitas, tips berkunjung, dan tombol fokus ke peta.

---

## BAB II — PERENCANAAN PRODUK (PRD)

Dokumen PRD lengkap tersimpan di berkas `docs/PRD.md`. Ringkasan komponen perencanaannya sebagai berikut:

### 2.1 Target Pengguna
- **Wisatawan Keluarga & Akhir Pekan (25–45 tahun):** membutuhkan info akses jalan mobil/motor, keamanan, harga tiket, toilet, dan wisata kuliner.
- **Anak Muda / Mahasiswa / Camper (18–26 tahun):** membutuhkan info spot foto, lahan camping, sewa tenda, dan kalkulator estimasi budget.
- **Pengelola Desa / Pokdarwis:** membutuhkan media promosi resmi terpusat untuk dibagikan ke media sosial.

### 2.2 Alur Pengguna (*User Flow*)
```text
Home (Beranda)
 ├── Jelajahi Destinasi → Filter Kategori → Buka Modal Detail Destinasi → Lihat di Peta
 ├── Tentang Kami       → Profil Pokdarwis, Visi Misi, Fasilitas & Tata Tertib
 ├── Foto Galery        → Filter Kategori → Klik Foto → Lightbox (Next/Prev/Esc)
 ├── Video Galery       → Pilih Video → Putar di Modal YouTube Player
 ├── Google Map         → Klik Titik Destinasi → Fokus Peta → Buka Google Maps
 └── Kontak             → Form Pesan / WhatsApp • Kalkulator Biaya • FAQ Accordion
```

### 2.3 Kebutuhan Non-Fungsional
- **Responsif:** mendukung layar mobile (`360px`) hingga desktop (`1440px`).
- **Performa:** gambar menggunakan *lazy loading*, iframe video tidak dimuat sebelum pengguna menekan tombol putar.
- **Aksesibilitas:** kontras warna memenuhi standar keterbacaan, atribut `alt` pada gambar, serta navigasi keyboard (`Esc`, panah kiri/kanan pada lightbox).

---

## BAB III — PERANCANGAN UI/UX (GOOGLE STITCH)

Perancangan UI/UX dilakukan menggunakan **Google Stitch** pada proyek:
- **Nama Proyek:** `Desa Wisata Curug Lestari`
- **Tautan Kanvas:** https://stitch.google.com/projects/11464267845293516431
- **Dokumen Desain:** `DESIGN.md` (menjadi acuan konsistensi visual seluruh layar)

### 3.1 Sistem Desain (*Design System*)
Mengikuti hasil generate `DESIGN.md` dari Google Stitch dengan pendekatan *Minimalism Editorial* bernuansa ekowisata pegunungan Indonesia:

| Elemen | Spesifikasi |
|---|---|
| **Warna Utama (Primary)** | `#00452A` (Hijau Hutan Dalam) / Hover `#1B5E3F` / Aksen `#93D5AE` |
| **Warna Sekunder (Secondary)** | `#914C18` (Terakota Bumi) / Container `#FDA468` |
| **Warna Tersier (Tertiary)** | `#004442` (Hijau Kebiruan Kabut) |
| **Latar & Permukaan (Surface)** | `#F6FBF4` (Putih Kehijauan Lembut) / Kartu `#FFFFFF` / Garis `#BFC9C0` |
| **Tipografi Judul** | **Gelasio** (Transitional Serif — kesan hangat & editorial) |
| **Tipografi Isi & UI** | **PT Sans** (Humanist Sans — mudah dibaca di mobile & desktop) |
| **Tipografi Angka/Koordinat** | **Red Hat Mono** (`tabular-nums` — tarif, durasi, koordinat GPS) |
| **Sudut Membulat** | Kartu `16px`, Tombol/Input `12px`, Filter Pill `9999px` |

### 3.2 Daftar Layar yang Dirancang di Google Stitch (1440px Desktop)
1. **Home** (`screens/home/Home.html`)
2. **Tentang Kami** (`screens/tentang-kami/TentangKami.html`)
3. **Foto Galery** (`screens/foto-galery/FotoGalery.html`)
4. **Video Galery** (`screens/video-galery/VideoGalery.html`)
5. **Google Map** (`screens/google-map/GoogleMap.html`)
6. **Kontak** (`screens/kontak/Kontak.html`)

*(Lampirkan screenshot kanvas Google Stitch di bagian ini saat mengonversi laporan ke Word/PDF.)*

---

## BAB IV — IMPLEMENTASI WEBSITE

### 4.1 Teknologi yang Digunakan
| Teknologi | Fungsi |
|---|---|
| **HTML5 Semantik** | Struktur dokumen aksesibel (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`) |
| **Tailwind CSS (CDN) + `tailwind.config.js`** | Styling cepat berbasis token warna, radius, dan tipografi dari Google Stitch `DESIGN.md` |
| **CSS3 Kustom (`css/styles.css`)** | Smooth scroll, state aktif navigasi, hero scrim, transisi modal/lightbox, dukungan `prefers-reduced-motion` |
| **Vanilla JavaScript (`js/data.js`, `js/app.js`)** | Render data terpusat, filter kategori, modal detail, lightbox, video modal, peta interaktif, kalkulator biaya, validasi form, accordion FAQ |
| **Google Fonts & Material Symbols** | Tipografi `Gelasio`, `PT Sans`, `Red Hat Mono`, serta ikon antarmuka yang konsisten |

### 4.2 Dokumentasi Prompt Arena AI
Untuk memenuhi ketentuan reproduksi/implementasi menggunakan **Arena AI**, seluruh spesifikasi PRD dan token desain Google Stitch telah dirangkum menjadi satu prompt siap salin pada berkas `docs/ARENA_AI_PROMPT.md`. *(Lampirkan tangkapan layar eksekusi Arena AI jika diminta dosen.)*

### 4.3 Struktur Berkas Proyek
```text
desa-wisata-curug-lestari/
├── index.html
├── tailwind.config.js
├── vercel.json
├── README.md
├── css/styles.css
├── js/
│   ├── data.js
│   └── app.js
├── assets/images/
└── docs/
    ├── PRD.md
    ├── ARENA_AI_PROMPT.md
    └── LAPORAN_PEMBUATAN_WEBSITE.md
```

### 4.4 Ringkasan Fitur Interaktif yang Diimplementasikan
- **Sticky Navbar & Active Section Highlight:** menggunakan `IntersectionObserver` dan menu drawer responsif di perangkat mobile.
- **Filter Dinamis Destinasi & Foto:** menyaring kartu secara instan tanpa reload halaman.
- **Lightbox Foto Fullscreen:** mendukung navigasi tombol Sebelumnya/Berikutnya, counter (`1 / 9`), dan shortcut keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Lazy-Loaded Video Player:** thumbnail dimuat ringan terlebih dahulu; embed `youtube-nocookie.com` baru diinjeksi saat pengguna menekan Putar.
- **Google Map Interaktif:** klik salah satu dari 4 kartu destinasi untuk memusatkan peta iframe ke koordinat terkait serta membuka rute langsung di Google Maps.
- **Kalkulator Estimasi Biaya Real-Time:** otomatis menghitung total tiket/paket, sewa tenda dome (`Rp 75.000/unit`), dan parkir sesuai pilihan harian atau menginap, dilengkapi estimasi per orang.
- **Validasi Form Kontak & Integrasi WhatsApp:** memvalidasi input wajib & format nomor telepon sebelum menampilkan notifikasi atau membuka pesan WhatsApp terformat otomatis.

---

## BAB V — VERSION CONTROL (GITHUB) & DEPLOYMENT (VERCEL)

### 5.1 Penyimpanan Source Code di GitHub (Public)
Source code proyek disiapkan untuk disimpan dalam repository **GitHub berstatus Public** dengan seluruh berkas sumber, dokumentasi PRD, prompt Arena AI, aset gambar, serta `README.md`.

Langkah publikasi repository:
```bash
git init
git add .
git commit -m "feat: website promosi Desa Wisata Curug Lestari"
git branch -M main
git remote add origin https://github.com/<username>/desa-wisata-curug-lestari.git
git push -u origin main
```
*(Lampirkan screenshot halaman repository GitHub dengan label **Public** pada bagian ini.)*

### 5.2 Deployment Online Menggunakan Vercel
Website telah berhasil di-deploy ke **Vercel** pada lingkungan *production* dengan detail berikut:
- **Project Name:** `desa-wisata-curug-lestari`
- **Production URL:** https://desa-wisata-curug-lestari.vercel.app
- **Platform / Konfigurasi:** Static site (`cleanUrls: true`, `trailingSlash: false`)
- **Status Deployment:** `READY` (HTTP `200 OK`, HTTPS aktif)

*(Lampirkan screenshot dashboard Vercel dan tampilan live website di browser/HP pada bagian ini.)*

---

## BAB VI — PENGUJIAN & VERIFIKASI

### 6.1 Tabel Pengujian Fungsional (*Black-Box Testing*)

| No | Skenario Pengujian | Hasil yang Diharapkan | Status |
|---|---|---|---|
| 1 | Akses URL produksi Vercel | Halaman utama tampil lengkap via HTTPS (`200 OK`, 0 error console, 32/32 request sukses) | **Lulus (Browser Verified)** |
| 2 | Validasi sintaks JavaScript (`node --check`) | Tidak ada syntax error di `data.js`, `app.js`, `tailwind.config.js` | **Lulus** |
| 3 | Filter kategori destinasi (`Air Terjun` → `Semua`) | Menampilkan 1 kartu (*Curug Pelangi Lestari*) lalu kembali 4 kartu | **Lulus (Browser Verified)** |
| 4 | Klik kartu destinasi | Modal detail terbuka dengan judul, harga (`Rp 25.000 / orang`), fasilitas, dan koordinat | **Lulus (Browser Verified)** |
| 5 | Filter & Lightbox Foto Galery (`Kuliner`) | Foto tersaring (2 foto), lightbox terbuka (`1 / 2`), tombol tutup bekerja | **Lulus (Browser Verified)** |
| 6 | Video Galery modal player | Modal terbuka dan memuat iframe YouTube saat tombol putar diklik | Terimplementasi (siap uji manual klik video) |
| 7 | Google Map titik destinasi (`Bukit Kabut Sunrise Point`) | Koordinat & tautan berubah ke `-6.7232, 106.6448` | **Lulus (Browser Verified)** |
| 8 | Kalkulator Estimasi Biaya (`6 orang`, `1 tenda`, `mobil`, harian) | Total dihitung otomatis menjadi `Rp 325.000` (`≈ Rp 54.167 / orang`) | **Lulus (Browser Verified)** |
| 9 | Form Kontak & FAQ Accordion | Validasi kolom wajib aktif, accordion membuka/menutup jawaban | Terimplementasi (siap uji manual) |

---

## BAB VII — PENUTUP

### 7.1 Kesimpulan
1. Website promosi **Desa Wisata Curug Lestari** berhasil dirancang dan dibangun sebagai portal informasi terpusat bagi wisatawan yang ingin mengenal destinasi air terjun, tempat camping, wisata kuliner, dan spot foto alam.
2. Seluruh tahapan — mulai dari penyusunan **PRD**, perancangan sistem desain dan 6 layar antarmuka di **Google Stitch**, implementasi kode responsif dan interaktif (plus dokumentasi prompt **Arena AI**), hingga publikasi online di **Vercel** (`https://desa-wisata-curug-lestari.vercel.app`) — telah diselesaikan secara terstruktur.

### 7.2 Saran Pengembangan Selanjutnya
- Menambahkan backend/database (misalnya Supabase atau Firebase) agar data reservasi camping dan ulasan pengunjung tersimpan otomatis.
- Menambahkan fitur pembayaran online (payment gateway QRIS otomatis) dan kalender ketersediaan kavling tenda real-time.
- Mengintegrasikan cuaca lokal real-time dan status debit air Curug Pelangi melalui API agar pengunjung lebih aman sebelum berangkat.

---
*Catatan: Seluruh nama destinasi, alamat detail, nomor kontak, dan tarif dalam laporan ini merupakan studi kasus fiktif untuk kebutuhan tugas akademik.*
