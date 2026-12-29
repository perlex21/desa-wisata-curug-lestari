// Data terpusat Desa Wisata Curug Lestari
// Catatan: Nama desa, kontak, dan tarif merupakan data studi kasus fiktif realistis.

const DESTINATIONS = [
  {
    id: 'curug-pelangi',
    category: 'Air Terjun',
    name: 'Curug Pelangi Lestari',
    subtitle: 'Air Terjun & Kolam Alami',
    price: 25000,
    priceLabel: 'Rp 25.000 / orang',
    hours: '07.00 – 17.00 WIB',
    duration: '15–20 menit trekking',
    difficulty: 'Ringan – Menengah',
    coords: '-6.7248, 106.6412',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=-6.7248,106.6412',
    image: 'assets/images/curug-pelangi.jpg',
    imageAlt: 'Air terjun Curug Pelangi Lestari dengan kolam jernih dikelilingi tebing hijau',
    badgeColor: 'bg-light-tertiary-container text-white',
    description:
      'Air terjun setinggi 35 meter dengan kolam alami berwarna kehijauan yang jernih. Pada pukul 08.00–10.30 WIB, sinar matahari kerap memantulkan bias pelangi tipis di antara kabut air.',
    facilities: ['Jalur trekking batu', 'Gazebo istirahat', 'Ruang bilas & ganti', 'Pos pemandu lokal', 'Penjaga keselamatan'],
    tips: 'Gunakan alas kaki anti-selip, datang pagi hari untuk pencahayaan pelangi terbaik, dan simpan perangkat elektronik di dry bag.'
  },
  {
    id: 'lembah-pinus',
    category: 'Camping',
    name: 'Lembah Pinus Camping Ground',
    subtitle: 'Area Berkemah Hutan Pinus',
    price: 35000,
    priceLabel: 'Rp 35.000 / malam',
    hours: '24 Jam (Check-in 13.00 WIB)',
    duration: '5 menit dari area parkir',
    difficulty: 'Mudah (Ramah Keluarga)',
    coords: '-6.7261, 106.6435',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=-6.7261,106.6435',
    image: 'assets/images/camping-pinus.jpg',
    imageAlt: 'Tenda camping menghadap hutan pinus sejuk di Lembah Pinus Camping Ground',
    badgeColor: 'bg-light-primary text-white',
    description:
      'Hamparan rumput datar seluas 1,5 hektare di bawah rindangnya pohon pinus dengan suhu malam 16–19°C. Cocok untuk camping keluarga, komunitas kampus, maupun camper pemula.',
    facilities: ['Listrik titik bersama', 'Toilet & air bersih', 'Penyewaan tenda & matras', 'Area api unggun terkontrol', 'Keamanan 24 jam'],
    tips: 'Bawa jaket tebal atau sleeping bag hangat. Untuk rombongan di atas 10 orang, konfirmasi blok tenda melalui WhatsApp Pokdarwis.'
  },
  {
    id: 'saung-rasa',
    category: 'Kuliner',
    name: 'Saung Rasa Desa',
    subtitle: 'Kuliner Khas Sunda & Kopi Lokal',
    price: 35000,
    priceLabel: 'Mulai Rp 35.000 / porsi',
    hours: '08.00 – 20.00 WIB',
    duration: 'Area utama desa',
    difficulty: 'Akses langsung parkir',
    coords: '-6.7254, 106.6401',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=-6.7254,106.6401',
    image: 'assets/images/kuliner-saung.jpg',
    imageAlt: 'Hidangan nasi liwet, ikan bakar, sambal dadak, dan lalapan di saung bambu menghadap sawah',
    badgeColor: 'bg-light-secondary text-white',
    description:
      'Deretan saung bambu terbuka di tepi sawah terasering yang menyajikan nasi liwet kastrol, ikan nila bakar sambal dadak, tempe mendoan hangat, lalapan kebun warga, serta kopi tubruk Halimun.',
    facilities: ['Saung bambu kapasitas 4–12 orang', 'Musala terdekat', 'Area bermain anak', 'Pembayaran tunai & QRIS', 'Oleh-oleh keripik & madu'],
    tips: 'Paket liwet bancakan untuk 4 orang sebaiknya dipesan minimal 1 jam sebelumnya saat akhir pekan.'
  },
  {
    id: 'bukit-kabut',
    category: 'Spot Foto',
    name: 'Bukit Kabut Sunrise Point',
    subtitle: 'Gardu Pandang & Spot Foto Alam',
    price: 15000,
    priceLabel: 'Rp 15.000 / orang',
    hours: '04.30 – 18.00 WIB',
    duration: '10 menit jalan kaki dari pos',
    difficulty: 'Ringan',
    coords: '-6.7232, 106.6448',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=-6.7232,106.6448',
    image: 'assets/images/sunrise-kabut.jpg',
    imageAlt: 'Pemandangan matahari terbit di atas lautan kabut pegunungan dari Bukit Kabut Sunrise Point',
    badgeColor: 'bg-light-secondary-container text-light-on-secondary-container',
    description:
      'Titik pandang tertinggi di desa wisata (1.250 mdpl) dengan dek kayu alami yang menghadap langsung ke lembah berkabut dan punggung Gunung Halimun saat matahari terbit.',
    facilities: ['Dek kayu foto panorama', 'Ayunan alam berkeamanan ganda', 'Kedai kopi pagi', 'Lampu jalur subuh', 'Spot duduk santai'],
    tips: 'Waktu terbaik foto lautan kabut adalah pukul 05.15–06.30 WIB saat musim kemarau atau awal musim hujan.'
  }
];

const TOUR_PACKAGES = [
  {
    name: 'Paket Jelajah Sehari',
    badge: 'Terpopuler',
    price: 'Rp 85.000',
    unit: '/ orang',
    min: 'Minimal 2 peserta',
    description: 'Pas untuk liburan singkat akhir pekan tanpa menginap.',
    includes: [
      'Tiket terusan Curug Pelangi & Bukit Kabut',
      'Pemandu lokal Pokdarwis',
      '1x makan siang liwet di Saung Rasa Desa',
      'Dokumentasi foto dasar & welcome drink teh hangat'
    ],
    waText: 'Halo Pokdarwis Curug Lestari, saya ingin tanya Paket Jelajah Sehari (Rp 85.000/orang).'
  },
  {
    name: 'Paket Camping Pinus 2H1M',
    badge: 'Favorit Komunitas',
    price: 'Rp 150.000',
    unit: '/ orang',
    min: 'Minimal 4 peserta',
    description: 'Pengalaman bermalam lengkap di bawah hutan pinus tanpa repot bawa tenda.',
    includes: [
      'Lahan camping & tiket masuk semua destinasi',
      'Tenda dome (kapasitas 4), matras, & lampu tenda',
      'Makan malam BBQ sederhana & sarapan kopi lokal',
      'Kayu bakar untuk api unggun terkontrol'
    ],
    waText: 'Halo Pokdarwis Curug Lestari, saya ingin reservasi Paket Camping Pinus 2H1M (Rp 150.000/orang).'
  },
  {
    name: 'Paket Keluarga Saung',
    badge: 'Hemat Rombongan',
    price: 'Rp 320.000',
    unit: '/ 4 orang',
    min: 'Berlaku untuk keluarga/teman',
    description: 'Pilihan santai untuk menikmati kuliner khas Sunda dan panorama desa.',
    includes: [
      'Tiket masuk kawasan wisata untuk 4 orang',
      'Reservasi saung bambu prioritas menghadap sawah',
      'Nasi liwet kastrol komplit + ikan bakar + lalapan',
      'Parkir 1 unit mobil gratis'
    ],
    waText: 'Halo Pokdarwis Curug Lestari, saya ingin pesan Paket Keluarga Saung (Rp 320.000/4 orang).'
  }
];

const GALLERY_PHOTOS = [
  {
    id: 1,
    title: 'Panorama Pagi Desa Wisata Curug Lestari',
    category: 'Spot Foto',
    location: 'Gerbang Bukit Timur',
    image: 'assets/images/hero-desa.jpg',
    caption: 'Hamparan sawah terasering, perumahan warga, hutan pinus, dan aliran air terjun diselimuti kabut tipis pagi.'
  },
  {
    id: 2,
    title: 'Tirai Air Curug Pelangi Lestari',
    category: 'Air Terjun',
    location: 'Zona Curug Utama',
    image: 'assets/images/curug-pelangi.jpg',
    caption: 'Kolam alami dangkal dengan air pegunungan jernih dan bebatuan sungai yang asri.'
  },
  {
    id: 3,
    title: 'Aliran Deras dari Tebing Hijau',
    category: 'Air Terjun',
    location: 'Sisi Atas Curug Pelangi',
    image: 'assets/images/curug-trail.jpg',
    caption: 'Jatuhan air setinggi 35 meter di tengah dinding hutan hujan tropis yang lembap.'
  },
  {
    id: 4,
    title: 'Bangun Pagi dari Tenda Pinus',
    category: 'Camping',
    location: 'Lembah Pinus Blok A',
    image: 'assets/images/camping-pinus.jpg',
    caption: 'Suasana sejuk membuka pintu tenda langsung menghadap deretan pohon pinus dan udara segar pegunungan.'
  },
  {
    id: 5,
    title: 'Api Unggun Malam Bersama',
    category: 'Camping',
    location: 'Area Komunitas Blok B',
    image: 'assets/images/campfire-malam.jpg',
    caption: 'Kehangatan api unggun di zona aman untuk menghangatkan suasana malam di ketinggian.'
  },
  {
    id: 6,
    title: 'Liwetan Komplit di Saung Bambu',
    category: 'Kuliner',
    location: 'Saung Rasa Desa',
    image: 'assets/images/kuliner-saung.jpg',
    caption: 'Nasi liwet kastrol, ikan bakar sambal dadak, tahu-tempe goreng, dan lalapan segar beralaskan daun pisang.'
  },
  {
    id: 7,
    title: 'Kopi Tubruk & Seduhan Hangat',
    category: 'Kuliner',
    location: 'Kedai Kopi Lereng',
    image: 'assets/images/kopi-saung.jpg',
    caption: 'Racikan kopi lokal sangrai warga yang pas dinikmati bersama teman setelah turun dari jalur trekking.'
  },
  {
    id: 8,
    title: 'Golden Hour di Bukit Kabut',
    category: 'Spot Foto',
    location: 'Bukit Kabut Sunrise Point',
    image: 'assets/images/sunrise-kabut.jpg',
    caption: 'Cahaya jingga matahari terbit menyinari lautan awan dan siluet perbukitan Gunung Halimun.'
  },
  {
    id: 9,
    title: 'Jembatan & Rimbunan Bambu Desa',
    category: 'Spot Foto',
    location: 'Jalur Penghubung Curug',
    image: 'assets/images/jembatan-alam.jpg',
    caption: 'Spot tenang favorit pengunjung untuk berfoto di antara hutan bambu dan sungai kecil.'
  }
];

const VIDEO_GALLERY = [
  {
    id: 'vid-profil',
    featured: true,
    title: 'Pesona Desa Wisata Curug Lestari — Official Teaser',
    category: 'Profil Desa',
    duration: '03:24',
    views: '12,4 rb tayangan',
    thumbnail: 'assets/images/hero-desa.jpg',
    youtubeId: 'ysz5S6PUM-U',
    summary: 'Gambaran menyeluruh keindahan Curug Pelangi, suasana camping malam di Lembah Pinus, kuliner saung, serta sunrise Bukit Kabut dalam satu perjalanan.'
  },
  {
    id: 'vid-curug',
    featured: false,
    title: 'Menyusuri Jalur Trekking Menuju Curug Pelangi',
    category: 'Air Terjun',
    duration: '02:18',
    views: '8,1 rb tayangan',
    thumbnail: 'assets/images/curug-pelangi.jpg',
    youtubeId: 'LXb3EKWsInQ',
    summary: 'Panduan singkat kondisi jalur batu, jembatan bambu, dan waktu terbaik untuk melihat pantulan pelangi di area air terjun.'
  },
  {
    id: 'vid-camping',
    featured: false,
    title: 'Malam Syahdu di Lembah Pinus Camping Ground',
    category: 'Camping',
    duration: '04:05',
    views: '6,7 rb tayangan',
    thumbnail: 'assets/images/campfire-malam.jpg',
    youtubeId: 'ScMzIvxBSi4',
    summary: 'Suasana sore hingga malam di area camping ground lengkap dengan fasilitas toilet, sumber listrik, dan api unggun.'
  },
  {
    id: 'vid-kuliner',
    featured: false,
    title: 'Cicip Liwetan & Ikan Bakar di Saung Rasa Desa',
    category: 'Kuliner',
    duration: '01:52',
    views: '5,3 rb tayangan',
    thumbnail: 'assets/images/kuliner-saung.jpg',
    youtubeId: 'aqz-KE-bpKQ',
    summary: 'Intip proses memasak nasi liwet kastrol dan racikan sambal dadak khas warga setempat dengan pemandangan sawah.'
  },
  {
    id: 'vid-sunrise',
    featured: false,
    title: 'Berburu Sunrise Lautan Kabut di Bukit Kabut',
    category: 'Spot Foto',
    duration: '02:47',
    views: '9,2 rb tayangan',
    thumbnail: 'assets/images/sunrise-kabut.jpg',
    youtubeId: 'jNQXAC9IVRw',
    summary: 'Timelapse matahari terbit pukul 05.30 WIB dari gardu pandang tertinggi Desa Wisata Curug Lestari.'
  }
];

const TESTIMONIALS = [
  {
    name: 'Raka Pratama',
    origin: 'Tangerang',
    rating: '5.0',
    trip: 'Camping Komunitas',
    quote: 'Akses ke lokasi sudah jelas banget lewat web ini, jadi nggak nyasar lagi. Lembah Pinus rapi, kamar mandi bersih, dan sunrise di Bukit Kabut benar-benar sepadan!'
  },
  {
    name: 'Nadia Kartika',
    origin: 'Jakarta Selatan',
    rating: '4.9',
    trip: 'Liburan Keluarga',
    quote: 'Anak-anak suka banget main air di pinggir kolam curug dan makan liwetan di Saung Rasa Desa. Harganya jujur dan warganya ramah.'
  },
  {
    name: 'Dimas Arya',
    origin: 'Bogor',
    rating: '4.8',
    trip: 'Hunting Foto Alam',
    quote: 'Datang jam 5 pagi buat ngejar kabut di gardu pandang. Rekomen banget kalkulator biayanya di website ini, pas buat ngatur budget rombongan.'
  }
];

const FACILITIES = [
  { icon: 'local_parking', title: 'Area Parkir Luas', desc: 'Kapasitas ±60 motor & 20 mobil dengan petugas parkir resmi.' },
  { icon: 'mosque', title: 'Musala Bersih', desc: 'Tersedia di area gerbang utama dan dekat Saung Rasa Desa lengkap tempat wudu.' },
  { icon: 'wc', title: 'Toilet & Ruang Bilas', desc: '8 bilik toilet bersih dan kamar bilas terpisah dengan sumber air pegunungan.' },
  { icon: 'medical_services', title: 'Pos P3K & Pemandu', desc: 'Siaga akhir pekan dengan perlengkapan pertolongan pertama dan radio komunikasi.' },
  { icon: 'storefront', title: 'Warung UMKM Warga', desc: 'Jajanan tradisional, minuman hangat, mie rebus, dan oleh-oleh kopi lokal.' },
  { icon: 'camping', title: 'Sewa Perlengkapan', desc: 'Tersedia tenda dome, matras, sleeping bag, hammock, dan kompor portable.' }
];

const ETIQUETTE_RULES = [
  'Bawa kembali sampah pribadi atau buang di tempat sampah terpilah yang tersedia.',
  'Gunakan alas kaki anti-selip saat melintasi jalur trekking menuju Curug Pelangi.',
  'Dilarang memetik tanaman, merusak pepohonan, atau mencoret bebatuan & gazebo.',
  'Nyalakan api unggun hanya di area lingkar batu yang telah disediakan pengelola.',
  'Patuhi batas area aman saat berenang di kolam air terjun, terutama ketika debit air tinggi.',
  'Jaga ketenangan malam di area camping mulai pukul 22.00 WIB demi kenyamanan bersama.'
];

const ROUTE_GUIDES = [
  {
    origin: 'Dari Tangerang',
    duration: '± 2 jam 30 menit',
    distance: '± 78 km',
    route: 'Tol Jakarta–Tangerang / JORR → Tol Jagorawi → Keluar Sentul Selatan / Bogor → Jl. Raya Dramaga → Pamijahan → Desa Curug Lestari.',
    note: 'Disarankan berangkat sebelum pukul 06.00 WIB saat akhir pekan untuk menghindari kepadatan Dramaga.'
  },
  {
    origin: 'Dari Jakarta',
    duration: '± 2 jam 15 menit',
    distance: '± 72 km',
    route: 'Tol Jagorawi arah Bogor → Keluar Tol Sentul Barat → Lingkar Luar Bogor → Ciampea → Pamijahan → Gerbang Wisata Curug Lestari.',
    note: 'Akses jalan aspal & beton mulus hingga area parkir mobil utama.'
  },
  {
    origin: 'Dari Kota Bogor',
    duration: '± 1 jam 10 menit',
    distance: '± 31 km',
    route: 'Jl. Raya Dramaga → Kampus IPB → Pasar Ciampea → Simpang Gunung Bunder → Ikuti penunjuk arah "Curug Lestari".',
    note: 'Tersedia angkutan desa dari Simpang Ciampea hingga pertigaan gerbang desa.'
  }
];

const FAQ_ITEMS = [
  {
    question: 'Apakah akses jalan bisa dilalui mobil keluarga dan motor matic?',
    answer: 'Bisa. Jalan utama menuju gerbang dan area parkir sudah beraspal serta cor beton. Untuk motor matic, pastikan kondisi rem dan ban dalam keadaan prima karena terdapat beberapa tanjakan ringan menjelang desa.'
  },
  {
    question: 'Bagaimana kondisi sinyal seluler dan koneksi internet di lokasi?',
    answer: 'Di area Saung Rasa Desa dan gerbang utama sinyal 4G (Telkomsel & XL) cukup stabil. Di sekitar lembah curug sinyal dapat melemah, namun tersedia Wi-Fi gratis terbatas di pos informasi Pokdarwis.'
  },
  {
    question: 'Apakah bisa menyewa tenda dan perlengkapan camping di tempat?',
    answer: 'Bisa. Pokdarwis menyediakan paket sewa tenda dome (Rp 75.000/unit/malam kapasitas 4 orang), matras, dan lampu tenda. Disarankan reservasi minimal H-2 saat akhir pekan atau libur panjang.'
  },
  {
    question: 'Metode pembayaran apa saja yang diterima?',
    answer: 'Loket tiket utama dan Saung Rasa Desa menerima pembayaran tunai maupun QRIS. Untuk transaksi di warung kecil milik warga, tetap disarankan menyiapkan uang tunai secukupnya.'
  }
];
