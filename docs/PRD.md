# Product Requirements Document (PRD)
## Website Promosi **Desa Wisata Curug Lestari**

| Atribut | Detail |
|---|---|
| **Nama Produk** | Website Promosi Desa Wisata Curug Lestari |
| **Versi Dokumen** | 1.0 |
| **Tanggal** | 29 Desember 2026 |
| **Penyusun** | Muhammad Firli Zakaria (Teknik Informatika, Semester 5, Kelas C2 — Universitas Muhammadiyah Tangerang) |
| **NIM / Dosen** | `24552010130` / Agung Wibowo, S.Kom., M.Kom. |
| **Mata Kuliah** | Kecerdasan Buatan |
| **Status** | Final Draft — Siap Masuk Tahap Desain (Google Stitch) & Implementasi |

> *Catatan: Nama desa wisata, detail kontak, dan data tarif merupakan studi kasus fiktif yang dirancang realistis untuk kebutuhan tugas promosi desa wisata.*

---

## 1. Latar Belakang & Permasalahan

Desa Wisata Curug Lestari memiliki empat potensi wisata alam dan budaya yang saling melengkapi:
1. **Air Terjun** (*Curug Pelangi Lestari*)
2. **Tempat Camping** (*Lembah Pinus Camping Ground*)
3. **Wisata Kuliner** (*Saung Rasa Desa*)
4. **Lokasi Foto Alam** (*Bukit Kabut Sunrise Point*)

Namun, saat ini informasi mengenai destinasi tersebut **belum tersedia secara terpusat**. Calon wisatawan kesulitan menemukan informasi lengkap mengenai deskripsi destinasi, foto/video aktual, lokasi peta & akses rute, harga tiket, jam operasional, serta kontak pengelola resmi (Pokdarwis). Akibatnya, potensi kunjungan wisatawan belum optimal dan pengelola sering kewalahan menjawab pertanyaan berulang melalui pesan pribadi.

## 2. Tujuan Produk & Indikator Keberhasilan

### Tujuan Utama
- Menyediakan **satu portal web terpusat** yang informatif, responsif, dan menarik secara visual untuk mempromosikan seluruh destinasi di Desa Wisata Curug Lestari.
- Memudahkan calon wisatawan merencanakan kunjungan (cek foto/video, peta rute, estimasi biaya, dan kontak pengelola).

### Indikator Keberhasilan (KPI Sederhana)
| Metrik | Target |
|---|---|
| Aksesibilitas perangkat | 100% responsif di mobile (Android/iOS) dan desktop |
| Kelengkapan informasi destinasi | 4/4 kategori destinasi memiliki deskripsi, galeri, jam buka, harga tiket, dan titik peta |
| Performa muat halaman | < 3 detik pada koneksi 4G/Wi-Fi normal |
| Ketersediaan online | Dapat diakses publik via URL HTTPS (Vercel) tanpa error 404/500 |

## 3. Target Pengguna (User Persona)

1. **Wisatawan Keluarga & Akhir Pekan (25–45 tahun)** — Mencari informasi keamanan, akses jalan mobil/motor, harga tiket, fasilitas toilet/parkir, dan wisata kuliner.
2. **Anak Muda / Mahasiswa / Camper (18–26 tahun)** — Fokus pada spot foto estetik, area camping ground, sewa tenda, estimasi budget hemat, serta rute menuju lokasi dari Jabodetabek/Banten.
3. **Pengelola Desa / Pokdarwis** — Membutuhkan media promosi resmi yang bisa dibagikan di media sosial dan mengurangi pertanyaan dasar yang berulang.

## 4. Ruang Lingkup & Daftar Fitur Utama (Minimal 5 Ide Fitur — Tersedia 8 Fitur)

### Fitur Wajib Berbasis Halaman (6 Halaman / Bagian Utama)

| No | Fitur / Halaman | Deskripsi & Kebutuhan Fungsional | Prioritas |
|---|---|---|---|
| **1** | **Home (Beranda)** | Hero section dengan headline promosi & tombol CTA ("Jelajahi Destinasi", "Lihat Peta"), ringkasan statistik desa wisata (4 destinasi, jam buka, rating pengunjung), kartu sorotan 4 destinasi utama dengan modal detail & pencarian/filter kategori, paket wisata singkat, serta testimoni pengunjung. | Must-Have |
| **2** | **Tentang Kami** | Profil singkat Desa Wisata Curug Lestari, sejarah & pengelolaan berbasis Pokdarwis, visi & misi desa wisata berkelanjutan, daftar fasilitas umum (parkir, musala, toilet, pos P3K, warung), serta tata tertib/etika berkunjung (jaga kebersihan, keselamatan). | Must-Have |
| **3** | **Foto Galery** | Kumpulan foto dokumentasi destinasi dalam tata letak grid responsif, dilengkapi **filter kategori** (`Semua`, `Air Terjun`, `Camping`, `Kuliner`, `Spot Foto`), caption singkat per foto, serta fitur **Lightbox Preview** (buka ukuran penuh, navigasi foto sebelumnya/berikutnya, tombol Esc). | Must-Have |
| **4** | **Video Galery** | Koleksi video promosi dan cuplikan pengalaman wisata (teaser desa wisata, jalur trekking curug, suasana camping malam, review kuliner). Dilengkapi thumbnail menarik, durasi, filter kategori, dan **modal pemutar video** interaktif (YouTube embed / fallback preview agar tidak berat saat load awal). | Must-Have |
| **5** | **Google Map & Panduan Rute** | Embed **Google Maps** interaktif yang mengarah ke area wisata, daftar titik koordinat/penanda 4 destinasi (klik untuk fokus/buka Google Maps di tab baru), panduan rute dari Jakarta/Tangerang/Bogor, estimasi waktu tempuh, info kondisi jalan, serta jam operasional & harga parkir. | Must-Have |
| **6** | **Kontak & Reservasi Cepat** | Informasi kontak resmi Pokdarwis (telepon, WhatsApp, email, Instagram, alamat lengkap, jam layanan), **formulir kirim pesan / tanya reservasi** dengan validasi sisi klien dan konfirmasi instan (plus opsi lanjut ke WhatsApp dengan teks otomatis), serta bagian **FAQ** singkat. | Must-Have |

### Fitur Nilai Tambah (Bonus — 2 Fitur Interaktif)

| No | Fitur Tambahan | Deskripsi | Prioritas |
|---|---|---|---|
| **7** | **Kalkulator Estimasi Biaya Kunjungan** | Wisatawan bisa memilih jumlah orang, jenis tiket (wisata harian / paket camping), sewa tenda, dan jenis kendaraan untuk menghitung estimasi total biaya perjalanan secara otomatis. | Should-Have |
| **8** | **Modal Detail Destinasi & Dark/Light Readability** | Setiap kartu destinasi di Home dapat diklik untuk membuka detail lengkap (fasilitas, harga, jam buka, tips berkunjung, tombol langsung ke Peta). | Should-Have |

## 5. User Flow Utama

```text
Pengunjung Membuka Website (Home)
   ├── Klik "Jelajahi Destinasi" → Filter Kategori → Buka Detail Destinasi
   ├── Navigasi ke "Tentang Kami" → Baca Profil, Fasilitas & Tata Tertib
   ├── Navigasi ke "Foto Galery" → Filter Kategori → Klik Foto (Lightbox)
   ├── Navigasi ke "Video Galery" → Pilih Video → Putar di Modal Player
   ├── Navigasi ke "Google Map" → Lihat Peta / Titik Destinasi → Buka Rute di Google Maps
   └── Navigasi ke "Kontak" → Baca FAQ / Hitung Estimasi Biaya → Kirim Form Pesan / WhatsApp
```

## 6. Kebutuhan Non-Fungsional

- **Responsivitas:** Layout mobile-first yang rapi di lebar layar `360px` (smartphone Android), `768px` (tablet), hingga `1440px` (desktop).
- **Aksesibilitas:** Kontras teks tinggi (minimal WCAG AA), atribut `alt` deskriptif pada seluruh gambar, navigasi keyboard (Esc untuk menutup modal), dan ukuran tombol sentuh yang nyaman.
- **Performa:** Gambar menggunakan lazy loading (`loading="lazy"`), ukuran aset optimal, serta tidak memuat iframe video berat sebelum user mengklik thumbnail.
- **Navigasi:** Sticky header dengan menu jelas (`Home`, `Tentang Kami`, `Foto Galery`, `Video Galery`, `Google Map`, `Kontak`) dan menu drawer/hamburger di layar mobile.
- **Hosting & Repo:** Source code dikelola di repository **GitHub (Public)** dan di-deploy otomatis melalui **Vercel** (HTTPS).

## 7. Rencana Arsitektur & Alur Pengerjaan

1. **Tahap 1 — PRD:** Finalisasi dokumen perencanaan ini (daftar masalah, persona, 8 fitur, user flow).
2. **Tahap 2 — Desain UI/UX (Google Stitch):** Pembuatan design system (`DESIGN.md`) dan rancangan antarmuka desktop/mobile yang mencakup ke-6 halaman/bagian utama di Google Stitch.
3. **Tahap 3 — Implementasi Website:** Menerjemahkan PRD dan desain Google Stitch menjadi website multi-section/SPA yang interaktif dan responsif (HTML5, CSS3/Tailwind CSS, Vanilla JavaScript modular) dengan dukungan eksekusi/prompt untuk Arena AI.
4. **Tahap 4 — Repository GitHub (Public):** Menyimpan seluruh source code, `PRD.md`, dan dokumentasi proyek di repository GitHub berstatus Public.
5. **Tahap 5 — Deployment Vercel:** Melakukan deploy online ke Vercel sehingga dapat diakses publik via URL HTTPS.
6. **Tahap 6 — Laporan Akhir:** Menyusun laporan lengkap proses pembuatan website dari analisis kasus hingga pengujian & link live.

## 8. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Foto/video eksternal gagal dimuat | Tampilan galeri kosong | Gunakan URL foto berlisensi bebas yang stabil + fallback styling/gambar alternatif; gunakan thumbnail lokal/terkurasi untuk video |
| Embed Google Maps terblokir / lambat | Peta tidak tampil cepat | Sediakan koordinat teks, panduan rute manual, dan tombol langsung "Buka di Google Maps" |
| Form kontak tanpa backend server | Pesan tidak tersimpan di DB | Sediakan validasi sisi klien, notifikasi sukses jelas, dan tombol kirim langsung ke WhatsApp pengelola |

## 9. Kriteria Selesai (Definition of Done)

- [x] PRD selesai dengan minimal 5 fitur (tercapai 8 fitur) dan mencakup Home, Tentang Kami, Foto Galery, Video Galery, Google Map, Kontak.
- [ ] Rancangan UI/UX dibuat di Google Stitch.
- [ ] Website terimplementasi sesuai PRD & desain (plus prompt Arena AI terdokumentasi).
- [ ] Seluruh fitur interaktif (filter foto, lightbox, video modal, kalkulator biaya, form kontak, peta) berfungsi tanpa error console.
- [ ] Source code tersimpan di repository GitHub (Public).
- [ ] Website live di Vercel & dapat diakses online.
- [ ] Laporan pembuatan website selesai disusun.
