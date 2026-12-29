// Desa Wisata Curug Lestari — Interaktivitas utama
(function () {
  const WA_NUMBER = '6281234567890';
  let currentFilteredPhotos = [...GALLERY_PHOTOS];
  let currentLightboxIndex = 0;

  const formatRupiah = (amount) =>
    'Rp ' + Number(amount || 0).toLocaleString('id-ID');

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  // ==================== MOBILE MENU ====================
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileIcon = document.getElementById('mobile-menu-icon');

  mobileBtn?.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    mobileIcon.textContent = isHidden ? 'menu' : 'close';
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileIcon.textContent = 'menu';
    });
  });

  // ==================== ACTIVE NAV ON SCROLL ====================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['home', 'tentang-kami', 'foto-galery', 'video-galery', 'google-map', 'kontak']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // ==================== DESTINATIONS ====================
  const destGrid = document.getElementById('destinations-grid');

  function renderDestinations(filter = 'Semua') {
    const list = filter === 'Semua'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === filter);

    destGrid.className = list.length === 1
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl'
      : list.length === 2
        ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6';

    destGrid.innerHTML = list.map((d) => `
      <article class="eco-card bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden flex flex-col cursor-pointer group"
        data-dest-id="${escapeHtml(d.id)}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHtml(d.name)}">
        <div class="relative h-48 overflow-hidden bg-light-surface-container">
          <img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.imageAlt)}" loading="lazy"
            class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${d.badgeColor}">
            ${escapeHtml(d.category)}
          </span>
        </div>
        <div class="p-5 flex flex-col flex-1 gap-2.5">
          <div>
            <h3 class="font-headline text-[19px] font-semibold text-light-on-surface group-hover:text-light-primary transition-colors leading-snug">
              ${escapeHtml(d.name)}
            </h3>
            <p class="text-[13px] text-light-on-surface-variant">${escapeHtml(d.subtitle)}</p>
          </div>
          <p class="text-[14px] text-light-on-surface-variant leading-relaxed line-clamp-3">
            ${escapeHtml(d.description)}
          </p>
          <div class="mt-auto pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
            <span class="font-mono text-[13px] font-semibold text-light-primary tabular-nums">${escapeHtml(d.priceLabel)}</span>
            <span class="inline-flex items-center gap-1 text-[13px] font-bold text-light-primary">
              Detail
              <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
          </div>
        </div>
      </article>
    `).join('');

    destGrid.querySelectorAll('[data-dest-id]').forEach((card) => {
      const open = () => openDestinationModal(card.dataset.destId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.querySelectorAll('.dest-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dest-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderDestinations(btn.dataset.filter);
    });
  });

  function openDestinationModal(id) {
    const d = DESTINATIONS.find((item) => item.id === id);
    if (!d) return;
    document.getElementById('dest-modal-img').src = d.image;
    document.getElementById('dest-modal-img').alt = d.imageAlt;
    document.getElementById('dest-modal-category').textContent = d.category;
    document.getElementById('dest-modal-title').textContent = d.name;
    document.getElementById('dest-modal-subtitle').textContent = d.subtitle;
    document.getElementById('dest-modal-price').textContent = d.priceLabel;
    document.getElementById('dest-modal-desc').textContent = d.description;
    document.getElementById('dest-modal-hours').textContent = d.hours;
    document.getElementById('dest-modal-duration').textContent = d.duration;
    document.getElementById('dest-modal-coords').textContent = d.coords;
    document.getElementById('dest-modal-tips').textContent = ' ' + d.tips;
    document.getElementById('dest-modal-facilities').innerHTML = d.facilities
      .map((f) => `<span class="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-[12.5px] font-bold text-light-on-surface">${escapeHtml(f)}</span>`)
      .join('');

    const mapBtn = document.getElementById('dest-modal-map-btn');
    mapBtn.onclick = (e) => {
      e.preventDefault();
      closeModal('destination-modal');
      selectMapDestination(d.id);
      document.getElementById('google-map').scrollIntoView({ behavior: 'smooth' });
    };

    openModal('destination-modal');
  }

  // ==================== TOUR PACKAGES & TESTIMONIALS ====================
  document.getElementById('packages-grid').innerHTML = TOUR_PACKAGES.map((p, idx) => `
    <article class="bg-light-surface-container-lowest rounded-lg border ${idx === 0 ? 'border-light-primary ring-1 ring-light-primary/20' : 'border-light-outline-variant'} p-6 flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-3">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-headline text-[21px] font-semibold text-light-on-surface leading-snug">${escapeHtml(p.name)}</h3>
          <span class="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${idx === 0 ? 'bg-light-primary text-white' : 'bg-light-surface-variant text-light-primary'}">${escapeHtml(p.badge)}</span>
        </div>
        <p class="font-mono text-[24px] font-semibold text-light-primary tabular-nums">
          ${escapeHtml(p.price)} <span class="font-body text-[14px] font-normal text-light-on-surface-variant">${escapeHtml(p.unit)}</span>
        </p>
        <p class="text-[14px] text-light-on-surface-variant">${escapeHtml(p.description)}</p>
        <ul class="space-y-2 pt-2 text-[14px] text-light-on-surface">
          ${p.includes.map((inc) => `
            <li class="flex items-start gap-2">
              <span class="material-symbols-outlined text-[18px] text-light-primary mt-0.5 shrink-0">check_circle</span>
              <span>${escapeHtml(inc)}</span>
            </li>`).join('')}
        </ul>
      </div>
      <div class="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-2">
        <span class="text-[12.5px] text-light-on-surface-variant">${escapeHtml(p.min)}</span>
        <a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(p.waText)}" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-white text-[13px] font-bold hover:bg-light-primary-container transition-colors">
          <span>Pesan via WA</span>
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      </div>
    </article>
  `).join('');

  document.getElementById('testimonials-grid').innerHTML = TESTIMONIALS.map((t) => `
    <figure class="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-6 flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="inline-flex items-center gap-1 text-light-secondary font-mono text-[14px] font-semibold tabular-nums">
            <span class="material-symbols-outlined icon-filled text-[18px]">star</span>
            ${escapeHtml(t.rating)}
          </span>
          <span class="px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-[11.5px] font-bold text-light-on-surface-variant">${escapeHtml(t.trip)}</span>
        </div>
        <blockquote class="text-[15px] text-light-on-surface leading-relaxed">“${escapeHtml(t.quote)}”</blockquote>
      </div>
      <figcaption class="pt-3 border-t border-light-outline-variant flex flex-col">
        <span class="font-bold text-[15px] text-light-on-surface">${escapeHtml(t.name)}</span>
        <span class="text-[13px] text-light-on-surface-variant">Wisatawan dari ${escapeHtml(t.origin)}</span>
      </figcaption>
    </figure>
  `).join('');

  // ==================== TENTANG KAMI ====================
  document.getElementById('facilities-grid').innerHTML = FACILITIES.map((f) => `
    <div class="p-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-3.5">
      <span class="w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined text-[24px]">${escapeHtml(f.icon)}</span>
      </span>
      <div>
        <h4 class="font-bold text-[16px] text-light-on-surface">${escapeHtml(f.title)}</h4>
        <p class="text-[14px] text-light-on-surface-variant mt-0.5 leading-relaxed">${escapeHtml(f.desc)}</p>
      </div>
    </div>
  `).join('');

  document.getElementById('etiquette-list').innerHTML = ETIQUETTE_RULES.map((r) => `
    <li class="flex items-start gap-2.5 text-[14.5px] text-light-on-surface leading-relaxed">
      <span class="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5">eco</span>
      <span>${escapeHtml(r)}</span>
    </li>
  `).join('');

  // ==================== FOTO GALERY & LIGHTBOX ====================
  const galleryGrid = document.getElementById('photo-gallery-grid');
  const galleryCount = document.getElementById('gallery-count');

  function renderGallery(filter = 'Semua') {
    currentFilteredPhotos = filter === 'Semua'
      ? [...GALLERY_PHOTOS]
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

    galleryCount.textContent = String(currentFilteredPhotos.length);

    galleryGrid.innerHTML = currentFilteredPhotos.map((p, idx) => `
      <figure class="eco-card bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden group cursor-pointer flex flex-col"
        data-photo-idx="${idx}" tabindex="0" role="button" aria-label="Buka foto ${escapeHtml(p.title)}">
        <div class="relative h-56 overflow-hidden bg-light-surface-container">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.caption)}" loading="lazy"
            class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-bold backdrop-blur-sm">
            ${escapeHtml(p.category)}
          </span>
          <span class="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-light-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
            <span class="material-symbols-outlined text-[20px]">zoom_in</span>
          </span>
        </div>
        <figcaption class="p-4 flex flex-col gap-1">
          <h3 class="font-bold text-[16px] text-light-on-surface group-hover:text-light-primary transition-colors">${escapeHtml(p.title)}</h3>
          <p class="text-[12.5px] text-light-tertiary font-bold flex items-center gap-1">
            <span class="material-symbols-outlined text-[14px]">location_on</span>${escapeHtml(p.location)}
          </p>
          <p class="text-[13.5px] text-light-on-surface-variant mt-1 leading-relaxed">${escapeHtml(p.caption)}</p>
        </figcaption>
      </figure>
    `).join('');

    galleryGrid.querySelectorAll('[data-photo-idx]').forEach((el) => {
      const open = () => openLightbox(Number(el.dataset.photoIdx));
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.querySelectorAll('.gallery-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  function updateLightboxContent() {
    const p = currentFilteredPhotos[currentLightboxIndex];
    if (!p) return;
    document.getElementById('lightbox-img').src = p.image;
    document.getElementById('lightbox-img').alt = p.caption;
    document.getElementById('lightbox-title').textContent = p.title;
    document.getElementById('lightbox-caption').textContent = p.caption;
    document.getElementById('lightbox-meta').textContent = `${p.category} • ${p.location}`;
    document.getElementById('lightbox-counter').textContent = `${currentLightboxIndex + 1} / ${currentFilteredPhotos.length}`;
  }

  function openLightbox(idx) {
    currentLightboxIndex = idx;
    updateLightboxContent();
    openModal('lightbox-modal');
  }

  document.getElementById('lightbox-prev').addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + currentFilteredPhotos.length) % currentFilteredPhotos.length;
    updateLightboxContent();
  });

  document.getElementById('lightbox-next').addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % currentFilteredPhotos.length;
    updateLightboxContent();
  });

  // ==================== VIDEO GALERY ====================
  const featuredVid = VIDEO_GALLERY.find((v) => v.featured);
  const otherVids = VIDEO_GALLERY.filter((v) => !v.featured);

  if (featuredVid) {
    document.getElementById('featured-video-container').innerHTML = `
      <div class="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-inverse-surface group cursor-pointer"
        data-video-id="${escapeHtml(featuredVid.id)}" role="button" tabindex="0" aria-label="Putar video ${escapeHtml(featuredVid.title)}">
        <img src="${escapeHtml(featuredVid.thumbnail)}" alt="${escapeHtml(featuredVid.title)}" loading="lazy"
          class="w-full h-[280px] sm:h-[360px] object-cover opacity-80 transition-transform duration-500 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"></div>
        <div class="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
          <div class="flex items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full bg-light-secondary text-white text-[12px] font-bold">Video Pilihan • ${escapeHtml(featuredVid.category)}</span>
            <span class="font-mono text-[13px] text-white bg-black/60 px-2.5 py-1 rounded-md tabular-nums">${escapeHtml(featuredVid.duration)}</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="max-w-xl">
              <h3 class="font-headline text-[22px] sm:text-[30px] font-bold text-white leading-tight">${escapeHtml(featuredVid.title)}</h3>
              <p class="text-[14px] sm:text-[15px] text-white/85 mt-1.5 leading-relaxed">${escapeHtml(featuredVid.summary)}</p>
            </div>
            <span class="inline-flex items-center gap-2 self-start sm:self-end px-5 py-3 rounded-full bg-white text-light-primary font-bold text-[14px] shadow-lg group-hover:bg-light-on-primary-container transition-colors shrink-0">
              <span class="material-symbols-outlined icon-filled text-[22px]">play_arrow</span>
              Putar Video
            </span>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById('video-grid').innerHTML = otherVids.map((v) => `
    <article class="eco-card bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden cursor-pointer group flex flex-col"
      data-video-id="${escapeHtml(v.id)}" role="button" tabindex="0" aria-label="Putar video ${escapeHtml(v.title)}">
      <div class="relative h-44 overflow-hidden bg-black">
        <img src="${escapeHtml(v.thumbnail)}" alt="${escapeHtml(v.title)}" loading="lazy"
          class="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105">
        <div class="absolute inset-0 bg-black/25 flex items-center justify-center">
          <span class="w-12 h-12 rounded-full bg-white/95 text-light-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <span class="material-symbols-outlined icon-filled text-[28px]">play_arrow</span>
          </span>
        </div>
        <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/65 text-white text-[11px] font-bold">${escapeHtml(v.category)}</span>
        <span class="absolute bottom-2.5 right-2.5 font-mono text-[11.5px] bg-black/75 text-white px-2 py-0.5 rounded tabular-nums">${escapeHtml(v.duration)}</span>
      </div>
      <div class="p-4 flex flex-col flex-1 gap-1.5">
        <h3 class="font-bold text-[15.5px] text-light-on-surface group-hover:text-light-primary transition-colors leading-snug">${escapeHtml(v.title)}</h3>
        <p class="text-[13px] text-light-on-surface-variant line-clamp-2">${escapeHtml(v.summary)}</p>
        <p class="mt-auto pt-2 text-[12px] text-light-on-surface-variant">${escapeHtml(v.views)}</p>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('[data-video-id]').forEach((el) => {
    const open = () => openVideoModal(el.dataset.videoId);
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  function openVideoModal(id) {
    const v = VIDEO_GALLERY.find((item) => item.id === id);
    if (!v) return;
    document.getElementById('video-modal-cat').textContent = v.category;
    document.getElementById('video-modal-title').textContent = v.title;
    document.getElementById('video-modal-summary').textContent = v.summary;
    document.getElementById('video-modal-duration').textContent = `Durasi ${v.duration}`;
    document.getElementById('video-modal-iframe').src = `https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`;
    openModal('video-modal');
  }

  // ==================== GOOGLE MAP INTERAKTIF ====================
  const mapPointsList = document.getElementById('map-points-list');
  const mapIframe = document.getElementById('google-map-iframe');
  const mapTitle = document.getElementById('active-map-title');
  const mapCoords = document.getElementById('active-map-coords');
  const mapLink = document.getElementById('active-map-link');

  function renderMapPoints(activeId = '') {
    mapPointsList.innerHTML = DESTINATIONS.map((d) => {
      const isActive = d.id === activeId;
      return `
        <button type="button" data-map-id="${escapeHtml(d.id)}"
          class="text-left p-4 rounded-lg border transition-colors flex items-start justify-between gap-3 ${
            isActive
              ? 'bg-light-surface-container-low border-light-primary ring-1 ring-light-primary/20'
              : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
          }">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-bold text-[15px] text-light-on-surface">${escapeHtml(d.name)}</span>
            </div>
            <p class="text-[12.5px] text-light-on-surface-variant mt-0.5">${escapeHtml(d.hours)} • <span class="font-mono text-light-primary tabular-nums">${escapeHtml(d.priceLabel)}</span></p>
            <p class="font-mono text-[12px] text-light-tertiary mt-1 tabular-nums">${escapeHtml(d.coords)}</p>
          </div>
          <span class="material-symbols-outlined text-[22px] ${isActive ? 'text-light-primary' : 'text-light-outline'} shrink-0">location_on</span>
        </button>
      `;
    }).join('');

    mapPointsList.querySelectorAll('[data-map-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectMapDestination(btn.dataset.mapId));
    });
  }

  function selectMapDestination(id) {
    const d = DESTINATIONS.find((item) => item.id === id);
    if (!d) return;
    mapTitle.textContent = d.name;
    mapCoords.textContent = d.coords;
    mapLink.href = d.mapUrl;
    mapIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(d.coords.replace(/\s+/g, ''))}&z=15&output=embed`;
    renderMapPoints(d.id);
  }

  document.getElementById('routes-grid').innerHTML = ROUTE_GUIDES.map((r) => `
    <div class="p-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
      <div class="flex items-center justify-between gap-2">
        <h4 class="font-bold text-[16px] text-light-on-surface">${escapeHtml(r.origin)}</h4>
        <span class="font-mono text-[12px] font-semibold text-light-tertiary bg-light-surface-container-low px-2.5 py-0.5 rounded-full tabular-nums">${escapeHtml(r.duration)}</span>
      </div>
      <p class="font-mono text-[12px] text-light-on-surface-variant tabular-nums">Jarak tempuh ${escapeHtml(r.distance)}</p>
      <p class="text-[14px] text-light-on-surface leading-relaxed mt-1">${escapeHtml(r.route)}</p>
      <p class="text-[12.5px] text-light-secondary mt-auto pt-2 border-t border-light-outline-variant">${escapeHtml(r.note)}</p>
    </div>
  `).join('');

  // ==================== KALKULATOR ESTIMASI BIAYA ====================
  const PRICE_TABLE = {
    harian: { label: 'Wisata Harian (Curug + Bukit Kabut)', perPerson: 40000, overnight: false },
    camping: { label: 'Camping Pinus Mandiri (2H1M)', perPerson: 50000, overnight: true },
    paket_sehari: { label: 'Paket Jelajah Sehari + Liwet', perPerson: 85000, overnight: false },
    paket_camping: { label: 'Paket Camping Lengkap 2H1M', perPerson: 150000, overnight: true }
  };

  const calcMode = document.getElementById('calc-mode');
  const calcPeople = document.getElementById('calc-people');
  const calcTents = document.getElementById('calc-tents');
  const calcVehicle = document.getElementById('calc-vehicle');

  function updateCalculator() {
    const mode = PRICE_TABLE[calcMode.value] || PRICE_TABLE.harian;
    const people = Math.max(1, Math.min(50, parseInt(calcPeople.value, 10) || 1));
    const tents = Math.max(0, Math.min(20, parseInt(calcTents.value, 10) || 0));
    const vehicle = calcVehicle.value;

    const ticketsSubtotal = people * mode.perPerson;
    const tentsSubtotal = tents * 75000;
    let parkingSubtotal = 0;
    if (vehicle === 'motor') parkingSubtotal = mode.overnight ? 10000 : 5000;
    if (vehicle === 'mobil') parkingSubtotal = mode.overnight ? 25000 : 10000;

    const total = ticketsSubtotal + tentsSubtotal + parkingSubtotal;
    const perPerson = Math.round(total / people);

    document.getElementById('calc-subtotal-tickets').textContent = formatRupiah(ticketsSubtotal);
    document.getElementById('calc-subtotal-tents').textContent = formatRupiah(tentsSubtotal);
    document.getElementById('calc-subtotal-parking').textContent = formatRupiah(parkingSubtotal);
    document.getElementById('calc-total').textContent = formatRupiah(total);
    document.getElementById('calc-per-person').textContent = `≈ ${formatRupiah(perPerson)} / orang`;

    return { mode, people, tents, vehicle, total, perPerson };
  }

  [calcMode, calcPeople, calcTents, calcVehicle].forEach((el) => {
    el.addEventListener('input', updateCalculator);
    el.addEventListener('change', updateCalculator);
  });

  document.getElementById('calc-send-wa').addEventListener('click', () => {
    const c = updateCalculator();
    const text = `Halo Pokdarwis Curug Lestari, saya sudah menghitung estimasi kunjungan:\n- Pilihan: ${c.mode.label}\n- Jumlah: ${c.people} orang\n- Sewa Tenda: ${c.tents} unit\n- Parkir: ${c.vehicle}\n- Estimasi Total: ${formatRupiah(c.total)}\n\nMohon info ketersediaannya ya, terima kasih.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });

  // ==================== CONTACT FORM ====================
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');

  function showFeedback(message, isError = false) {
    feedback.textContent = message;
    feedback.className = `p-3.5 rounded-md text-[14px] border ${
      isError
        ? 'bg-red-50 border-red-200 text-red-800'
        : 'bg-light-surface-container-low border-light-primary/30 text-light-primary'
    }`;
    feedback.classList.remove('hidden');
  }

  function buildContactWaText() {
    const name = document.getElementById('contact-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const topic = document.getElementById('contact-topic').value;
    const date = document.getElementById('contact-date').value || 'Belum ditentukan';
    const msg = document.getElementById('contact-message').value.trim();
    return `Halo Pokdarwis Curug Lestari,\nNama: ${name}\nNo. HP: ${phone}\nKeperluan: ${topic}\nRencana Tanggal: ${date}\nPesan: ${msg}`;
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const msg = document.getElementById('contact-message').value.trim();

    if (!name || !phone || !msg) {
      showFeedback('Mohon lengkapi Nama Lengkap, Nomor WhatsApp/Telepon, dan Pesan terlebih dahulu.', true);
      return;
    }

    if (phone.replace(/\D/g, '').length < 9) {
      showFeedback('Nomor WhatsApp/Telepon tampak belum lengkap. Gunakan minimal 9 digit angka.', true);
      return;
    }

    showFeedback(`Terima kasih, ${name}! Pesan Anda telah tercatat secara lokal (mode demo tanpa backend). Klik tombol "Lanjut ke WhatsApp" jika ingin langsung mengirim ke admin Pokdarwis.`, false);
  });

  document.getElementById('send-wa-direct').addEventListener('click', () => {
    const name = document.getElementById('contact-name').value.trim();
    const msg = document.getElementById('contact-message').value.trim();
    const text = name && msg
      ? buildContactWaText()
      : 'Halo Pokdarwis Curug Lestari, saya ingin bertanya informasi destinasi dan jadwal kunjungan.';
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });

  // ==================== FAQ ACCORDION ====================
  document.getElementById('faq-list').innerHTML = FAQ_ITEMS.map((item, idx) => `
    <div class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
      <button type="button" class="accordion-trigger w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-light-surface-container-low transition-colors"
        aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
        <span class="font-bold text-[15.5px] text-light-on-surface">${escapeHtml(item.question)}</span>
        <span class="material-symbols-outlined accordion-icon text-[22px] text-light-primary shrink-0">expand_more</span>
      </button>
      <div id="faq-panel-${idx}" class="${idx === 0 ? '' : 'hidden'} px-5 pb-4 text-[14.5px] text-light-on-surface-variant leading-relaxed">
        ${escapeHtml(item.answer)}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.accordion-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('hidden', expanded);
    });
  });

  // ==================== MODAL HELPERS ====================
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    if (id === 'video-modal') {
      document.getElementById('video-modal-iframe').src = '';
    }
    const anyOpen = ['destination-modal', 'lightbox-modal', 'video-modal'].some(
      (m) => !document.getElementById(m).classList.contains('hidden')
    );
    if (!anyOpen) document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  ['destination-modal', 'lightbox-modal', 'video-modal'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target.id === id) closeModal(id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['destination-modal', 'lightbox-modal', 'video-modal'].forEach(closeModal);
    }
    if (!document.getElementById('lightbox-modal').classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('lightbox-next').click();
    }
  });

  // ==================== INIT ====================
  renderDestinations('Semua');
  renderGallery('Semua');
  renderMapPoints('');
  updateCalculator();
})();
