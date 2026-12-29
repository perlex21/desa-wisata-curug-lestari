# Prompt Implementasi untuk Arena AI (Poin 3)

Gunakan prompt di bawah ini jika dosen meminta bukti tangkapan layar (*screenshot*) hasil generate website langsung di **Arena AI** (WebDev Arena / `lmarena.ai` / `arena.ai`). Prompt ini disusun langsung berdasarkan **PRD** (`docs/PRD.md`) dan sistem desain **Google Stitch** (`DESIGN.md`).

---

## Prompt Utama (Siap Salin & Tempel ke Arena AI)

```text
Buatkan website promosi wisata lengkap, responsif (mobile & desktop), dan interaktif dalam Bahasa Indonesia untuk "Desa Wisata Curug Lestari" (kaki Gunung Halimun, Jawa Barat) menggunakan HTML5, Tailwind CSS (CDN), dan Vanilla JavaScript dalam satu proyek web yang rapi.

### Latar Belakang & Permasalahan
Desa wisata ini memiliki 4 destinasi utama: Air Terjun (Curug Pelangi Lestari), Tempat Camping (Lembah Pinus Camping Ground), Wisata Kuliner (Saung Rasa Desa), dan Lokasi Foto Alam (Bukit Kabut Sunrise Point). Informasi sebelumnya belum terpusat sehingga website ini menjadi satu portal resmi bagi wisatawan dan pengelola Pokdarwis.

### Sistem Desain (Mengikuti Google Stitch DESIGN.md)
- Tone: Ekowisata pegunungan Indonesia — segar, hangat, bersih, dan terpercaya.
- Palet warna:
  - Background: #F6FBF4, Surface Card: #FFFFFF, Surface Low: #F1F5EE, Border: #BFC9C0
  - Primary (Hijau Hutan): #00452A, Primary Hover: #1B5E3F, Accent Mint: #93D5AE
  - Secondary (Terakota Bumi): #914C18, Secondary Soft: #FDA468
  - Tertiary (Biru Kabut): #004442
  - Teks Utama: #181D19, Teks Sekunder: #404942
- Tipografi (Google Fonts):
  - Heading/Display: Gelasio (Serif Editorial)
  - Body/UI: PT Sans (Humanist Sans)
  - Koordinat/Tarif/Durasi: Red Hat Mono (tabular-nums)
- Sudut membulat: Kartu 16px, Tombol/Input 12px, Pill filter 9999px.

### Navigasi Wajib (Sticky Navbar + Hamburger Menu Mobile)
1. Home
2. Tentang Kami
3. Foto Galery
4. Video Galery
5. Google Map
6. Kontak

### Kebutuhan Setiap Bagian/Halaman
1. **Home**
   - Hero banner layar penuh dengan tagline "Surga Alam Tersembunyi di Kaki Gunung Halimun", CTA "Jelajahi Destinasi" dan "Lihat Peta".
   - Bar statistik ringkas (4 Destinasi Utama, 1.250 mdpl, 07:00–17:00 WIB, Rating 4,8/5).
   - 4 kartu destinasi unggulan dengan filter kategori (`Semua`, `Air Terjun`, `Camping`, `Kuliner`, `Spot Foto`) dan modal detail destinasi saat diklik (harga tiket, jam buka, fasilitas, tips berkunjung).
   - Paket wisata singkat (Paket Jelajah Sehari Rp 85.000/orang, Paket Camping Pinus Rp 150.000/orang, Paket Keluarga Saung Rp 320.000/4 orang) + testimoni pengunjung.

2. **Tentang Kami**
   - Profil Desa Wisata Curug Lestari & cerita pengelolaan berbasis Pokdarwis.
   - Visi & Misi desa wisata berkelanjutan.
   - Grid fasilitas umum (Area Parkir Luas, Musala, Toilet Bersih, Pos P3K, Warung UMKM, Penyewaan Tenda).
   - Tata tertib & etika wisata (bawa turun sampah, dilarang merusak tanaman, jaga keselamatan di jalur licin).

3. **Foto Galery**
   - Filter kategori pill (`Semua`, `Air Terjun`, `Camping`, `Kuliner`, `Spot Foto`).
   - Grid foto responsif dengan caption & badge kategori.
   - Lightbox preview interaktif (buka foto penuh, navigasi Sebelumnya/Berikutnya, tutup dengan Esc atau tombol X).

4. **Video Galery**
   - Banner video promosi utama + grid video cuplikan (Air Terjun, Camping Malam, Kuliner Saung, Sunrise Bukit Kabut).
   - Setiap kartu menampilkan thumbnail, badge durasi (`tabular-nums`), kategori, dan tombol Play yang membuka modal pemutar video.

5. **Google Map**
   - Embed iframe Google Maps interaktif ke kawasan kaki Gunung Halimun / Pamijahan, Bogor.
   - 4 kartu titik koordinat destinasi (klik untuk fokus/buka Google Maps di tab baru), menampilkan jam buka & harga tiket.
   - Panduan rute dari Tangerang, Jakarta, dan Bogor + estimasi waktu tempuh & tarif parkir.

6. **Kontak**
   - Kartu kontak resmi Pokdarwis (Telepon, WhatsApp, Email, Instagram, Alamat, Jam Layanan).
   - Formulir kirim pesan / reservasi dengan validasi sisi klien, notifikasi sukses, dan tombol kirim langsung ke WhatsApp.
   - Kalkulator Estimasi Biaya Kunjungan (pilih jenis paket, jumlah pengunjung, sewa tenda, dan jenis kendaraan → tampilkan rincian & total Rupiah secara real-time).
   - Accordion FAQ singkat (akses kendaraan, sinyal seluler, sewa peralatan camping, pembayaran).

### Kualitas Teknis
- Mobile-first responsif dari 360px hingga 1440px.
- Kontras teks tinggi, atribut alt deskriptif, tanpa error JavaScript di console.
- Tambahkan footer konsisten dengan navigasi cepat & copyright Desa Wisata Curug Lestari.
```

---

## Catatan Penggunaan
- Jika Arena AI menghasilkan gambar yang rusak/tidak muncul, ganti atribut `src` gambar dengan aset lokal di folder `assets/images/`.
- Ambil screenshot proses prompt + hasil preview di Arena AI untuk dilampirkan di **BAB III / BAB IV Laporan Pembuatan Website**.
