// Siapkan navigasi, isi halaman, filter, formulir, modal, dan audio setelah DOM siap.
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();

  renderDestinations(soloData.destinations);
  renderCulinary(soloData.culinary);
  renderHotels(soloData.accommodations);
  renderBerandaPreviews();
  renderHistoryTimeline();
  renderBatikPhilosophy();
  renderTransport('toSolo');
  renderItinerary('1-hari');
  renderGallery('semua');

  initSearchAndFilter();
  initHotelSearchAndFilter();
  initCommunityReviews();
  initRecommendationForm();
  initModals();
  initAmbientAudio();
});

// Mengatur menu ponsel dan efek navbar; tautan memakai navigasi HTML biasa.
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  if (mobileToggle && navLinks) {
    function closeMenu() {
      navLinks.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active') && !navbar.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1220) closeMenu();
    });
  }


}

// Fungsi create... menyusun HTML kartu dari satu objek data.
function createDestCard(dest) {
  return `
    <article class="card-item" data-id="${dest.id}" data-category="${dest.category}">
      <div class="card-img-wrapper">
        <img src="${dest.image}" alt="${dest.name}" class="card-img" loading="lazy">
        <span class="card-badge-category">${dest.categoryLabel}</span>
      </div>
      <div class="card-body">
        <div class="card-rating-row">
          <div class="rating-stars"><span>★</span> ${dest.rating}</div>
          <span class="card-reviews-count">(${dest.reviewsCount} ulasan)</span>
        </div>
        <h3 class="card-title">${dest.name}</h3>
        <p class="card-description">${dest.shortDesc}</p>
        <div class="card-meta-list">
          <div class="meta-row">
            <span class="meta-label">Buka:</span>
            <span class="meta-value">${dest.openHours.split('(')[0]}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Tiket:</span>
            <span class="meta-value">${dest.ticketPrice.split('/')[0]}</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary-gold btn-card-detail" onclick="openDestinationDetail('${dest.id}')">Lihat Detail</button>
          <a href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-map" title="Buka di Google Maps" aria-label="Google Maps">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
            </svg>
          </a>
        </div>
      </div>
    </article>`;
}

// Membuat kartu kuliner beserta informasi dan tautan lokasinya.
function createCulinaryCard(food) {
  return `
    <article class="card-item">
      <div class="card-img-wrapper">
        <img src="${food.image}" alt="${food.name}" class="card-img" loading="lazy">
        <span class="card-badge-category">${food.bestTime}</span>
      </div>
      <div class="card-body">
        <div class="card-rating-row">
          <div class="rating-stars"><span>★</span> ${food.rating}</div>
          <span style="color: var(--gold-light); font-weight: 700; font-size: 0.85rem;">${food.priceRange}</span>
        </div>
        <h3 class="card-title">${food.name}</h3>
        <p class="card-description">${food.shortDesc}</p>
        <div class="card-meta-list">
          <div class="meta-row">
            <span class="meta-label">Lokasi:</span>
            <span class="meta-value">${food.location}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Wajib Coba:</span>
            <span class="meta-value" style="color: var(--gold-light); font-weight: 600;">${food.mustTry}</span>
          </div>
        </div>
        <div class="card-footer">
          <a href="${food.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-gold" style="width: 100%;">
            <span>Buka Google Maps</span>
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </article>`;
}

// Membuat kartu penginapan beserta tombol detail dan peta.
function createHotelCard(hotel) {
  return `
    <article class="card-item" data-id="${hotel.id}" data-category="${hotel.category}">
      <div class="card-img-wrapper">
        <img src="${hotel.image}" alt="${hotel.name}" class="card-img" loading="lazy">
        <span class="card-badge-category">${hotel.categoryLabel}</span>
      </div>
      <div class="card-body">
        <div class="card-rating-row">
          <div class="rating-stars"><span>★</span> ${hotel.rating}</div>
          <span style="color: var(--gold-light); font-weight: 700; font-size: 0.85rem;">${hotel.priceRange}</span>
        </div>
        <h3 class="card-title">${hotel.name}</h3>
        <p class="card-description">${hotel.shortDesc}</p>
        <div class="card-meta-list">
          <div class="meta-row">
            <span class="meta-label">Area:</span>
            <span class="meta-value">${hotel.area}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Tipe:</span>
            <span class="meta-value">${hotel.type}</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary-gold btn-card-detail" onclick="openHotelDetail('${hotel.id}')">Lihat Detail</button>
          <a href="${hotel.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-map" title="Buka di Google Maps" aria-label="Google Maps">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
            </svg>
          </a>
        </div>
      </div>
    </article>`
}

// Memasukkan kartu ke wadah halaman; tampilkan pesan jika hasilnya kosong.
function renderDestinations(items) {
  const container = document.getElementById('destinationsGrid');
  if (!container) return;
  container.innerHTML = items.length
    ? items.map(createDestCard).join('')
    : '<div class="empty-state"><p>Tidak ada destinasi yang sesuai dengan pencarian Anda.</p></div>';
}

// Menampilkan daftar kuliner dari data yang diberikan.
function renderCulinary(items) {
  const container = document.getElementById('culinaryGrid');
  if (container) container.innerHTML = items.map(createCulinaryCard).join('');
}

// Menampilkan daftar penginapan atau pesan jika tidak ada hasil.
function renderHotels(items) {
  const container = document.getElementById('hotelsGrid');
  if (!container) return;
  container.innerHTML = items.length
    ? items.map(createHotelCard).join('')
    : '<div class="empty-state"><p>Tidak ada penginapan yang sesuai dengan pencarian Anda.</p></div>';
}

// Mengisi beranda dengan beberapa pilihan populer sebagai pratinjau.
function renderBerandaPreviews() {
  const destEl = document.getElementById('berandaDestGrid');
  const culinaryEl = document.getElementById('berandaCulinaryGrid');
  const hotelEl = document.getElementById('berandaHotelGrid');

  if (destEl) destEl.innerHTML = soloData.destinations.filter(d => d.popular).slice(0, 3).map(createDestCard).join('');
  if (culinaryEl) culinaryEl.innerHTML = soloData.culinary.slice(0, 3).map(createCulinaryCard).join('');
  if (hotelEl) hotelEl.innerHTML = soloData.accommodations.filter(h => h.popular).slice(0, 3).map(createHotelCard).join('');
}

// Mengubah data sejarah menjadi daftar linimasa pada halaman.
function renderHistoryTimeline() {
  const container = document.getElementById('historyTimeline');
  if (!container) return;
  container.innerHTML = soloData.historyTimeline.map(item => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <span class="timeline-year">${item.year}</span>
        <h4 class="timeline-title">${item.title}</h4>
        <p class="timeline-desc">${item.desc}</p>
      </div>
    </div>`).join('');
}

// Menampilkan motif batik beserta makna dan penggunaan adatnya.
function renderBatikPhilosophy() {
  const container = document.getElementById('batikGrid');
  if (!container) return;
  container.innerHTML = soloData.batikPhilosophy.map(batik => `
    <div class="batik-card">
      <div class="batik-icon">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
      <h3 class="batik-name">${batik.name}</h3>
      <div class="batik-section-label">Makna:</div>
      <p class="batik-text">${batik.meaning}</p>
      <div class="batik-section-label">Penggunaan Adat:</div>
      <p class="batik-text" style="color: var(--gold-light); font-weight: 500;">${batik.usage}</p>
    </div>`).join('');
}

// Menampilkan informasi transportasi sesuai tab (menuju Solo atau di Solo).
function renderTransport(type) {
  const container = document.getElementById('transportGrid');
  if (!container) return;
  const items = soloData.transportation[type];
  container.innerHTML = items.map(item => `
    <div class="transport-card">
      <div class="transport-header">
        <div>
          <span class="transport-badge">${type === 'toSolo' ? item.mode : item.type}</span>
          <h4 class="transport-title">${type === 'toSolo' ? item.hub : item.name}</h4>
        </div>
      </div>
      <p class="transport-desc">${type === 'toSolo' ? item.desc : item.info}</p>
    </div>`).join('');
}

// Mengganti tab transportasi yang aktif dan memuat daftar yang sesuai.
window.switchTransportTab = function(type, button) {
  document.querySelectorAll('.transport-tab-btn').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  renderTransport(type);
};

// Menampilkan rencana perjalanan berdasarkan ID itinerary yang dipilih.
function renderItinerary(id) {
  const container = document.getElementById('itineraryDisplay');
  if (!container) return;

  const plan = soloData.itineraries.find(it => it.id === id);
  if (!plan) return;

  container.innerHTML = `
    <div class="itinerary-header-box">
      <h3 class="itinerary-name">${plan.title}</h3>
      <p class="itinerary-target">Rekomendasi: ${plan.target}</p>
    </div>
    <div class="itinerary-timeline-list">
      ${plan.steps.map(s => `
        <div class="itinerary-step">
          <span class="itinerary-time-tag">${s.time}</span>
          <p class="itinerary-act-text">${s.activity}</p>
        </div>
      `).join('')}
    </div>
  `;
}

// Mengganti tombol itinerary aktif lalu memperbarui isi rencana perjalanan.
window.switchItinerary = function(id, button) {
  document.querySelectorAll('.itinerary-btn').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  renderItinerary(id);
};

// Memuat seluruh foto atau hanya foto dari kategori yang dipilih.
function renderGallery(cat) {
  const container = document.getElementById('galleryGrid');
  if (!container) return;
  const items = cat === 'semua' ? soloData.gallery : soloData.gallery.filter(g => g.category === cat);

  container.innerHTML = items.map(item => `
    <div class="gallery-item" onclick="openLightbox('${item.image}', '${item.title} - ${item.caption}')">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="gallery-overlay">
        <div class="gallery-zoom-icon">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
          </svg>
        </div>
        <h4 class="gallery-caption-title">${item.title}</h4>
        <p class="gallery-caption-desc">${item.caption}</p>
      </div>
    </div>`).join('');
}

// Memperbarui filter galeri dan menandai tombol kategori yang aktif.
window.filterGallery = function(cat, button) {
  document.querySelectorAll('.gallery-filter-nav .filter-chip').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  renderGallery(cat);
};

// Membuka foto ukuran besar beserta keterangannya di lightbox.
window.openLightbox = function(imgSrc, caption) {
  const modal = document.getElementById('lightboxModal');
  const imgElem = document.getElementById('lightboxImg');
  const captionElem = document.getElementById('lightboxCaption');
  if (modal && imgElem) {
    imgElem.src = imgSrc;
    captionElem.textContent = caption;
    modal.classList.add('active');
  }
};

// Terapkan pencarian teks dan filter kategori pada daftar yang dipilih.
function setupSearchFilter(inputId, chipSelector, infoId, data, renderFn, searchProps, catAttr = 'data-category') {
  const input = document.getElementById(inputId);
  const chips = document.querySelectorAll(chipSelector);
  const info = document.getElementById(infoId);
  let activeCat = 'semua';

  function apply() {
    // Cocokkan teks pencarian dan kategori, lalu render hasil yang lolos.
    const q = (input ? input.value : '').toLowerCase().trim();
    const filtered = data.filter(item => {
      const matchCat = activeCat === 'semua' || item.category === activeCat;
      const matchQuery = !q || searchProps.some(prop => (item[prop] || '').toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    renderFn(filtered);
    if (info) {
      const isFiltered = q !== '' || activeCat !== 'semua';
      info.style.display = isFiltered ? 'block' : 'none';
      info.textContent = `Menampilkan ${filtered.length} dari ${data.length} pilihan`;
    }
  }

  if (input) input.addEventListener('input', apply);
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCat = chip.getAttribute(catAttr);
      apply();
    });
  });
}

// Mengaktifkan pencarian dan filter kategori destinasi.
function initSearchAndFilter() {
  setupSearchFilter('destinationSearch', '[data-category].filter-chip', 'searchResultsInfo',
    soloData.destinations, renderDestinations, ['name', 'shortDesc', 'categoryLabel']);
}

// Mengaktifkan pencarian dan filter kategori penginapan.
function initHotelSearchAndFilter() {
  setupSearchFilter('hotelSearch', '[data-hotel-cat]', 'hotelSearchResultsInfo',
    soloData.accommodations, renderHotels, ['name', 'shortDesc', 'area', 'type'], 'data-hotel-cat');
}

// Susun informasi item ke dalam modal detail yang digunakan bersama.
function showDetailModal(item, metaRows, descTitle) {
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('detailModalContent');
  if (!modal || !content) return;

  content.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="modal-hero-img">
    <div class="modal-content-body">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
        <span class="badge-tag">${item.categoryLabel}</span>
        <div class="rating-stars" style="font-size: 1.1rem;">
          <span>★</span> ${item.rating} <span style="font-size: 0.85rem; color: var(--text-muted);">(${item.reviewsCount} ulasan)</span>
        </div>
      </div>
      <h2 class="modal-title">${item.name}</h2>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 20px;">${item.address}</p>

      <div class="card-meta-list" style="margin-bottom: 24px;">
        ${metaRows.map(m => `
          <div class="meta-row">
            <span class="meta-label">${m.label}:</span>
            <span class="meta-value" ${m.highlight ? 'style="color: var(--gold-light); font-weight: 700;"' : ''}>${m.value}</span>
          </div>`).join('')}
      </div>

      <h4 style="font-size: 1.1rem; color: var(--gold-light); margin-bottom: 10px;">${descTitle}:</h4>
      <p style="color: var(--text-cream); line-height: 1.7; margin-bottom: 24px;">${item.fullDesc}</p>

      <h4 style="font-size: 1.1rem; color: var(--gold-light); margin-bottom: 10px;">Fasilitas & Layanan:</h4>
      <div class="modal-facilities-list">
        ${item.facilities.map(f => `<span class="facility-pill">✓ ${f}</span>`).join('')}
      </div>

      <div style="margin-top: 28px;">
        <a href="${item.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-gold" style="width: 100%;">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
          </svg>
          <span>Petunjuk Arah (Google Maps)</span>
        </a>
      </div>
    </div>`;

  modal.classList.add('active');
}

// Cari destinasi atau hotel dari ID, lalu tampilkan detailnya di modal bersama.
window.openDestinationDetail = function(destId) {
  const dest = soloData.destinations.find(d => d.id === destId);
  if (dest) showDetailModal(dest, [
    { label: 'Jam Buka', value: dest.openHours },
    { label: 'Harga Tiket', value: dest.ticketPrice, highlight: true }
  ], 'Tentang Destinasi');
};

window.openHotelDetail = function(hotelId) {
  const hotel = soloData.accommodations.find(h => h.id === hotelId);
  if (hotel) showDetailModal(hotel, [
    { label: 'Tipe Penginapan', value: hotel.type },
    { label: 'Kisaran Tarif', value: hotel.priceRange, highlight: true }
  ], 'Tentang Penginapan');
};

function initModals() {
  // Modal ditutup lewat tombol, klik area luar, atau tombol Escape.
  document.querySelectorAll('.modal-close-btn').forEach(btn => btn.addEventListener('click', closeAllModals));
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeAllModals();
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}

// Menutup semua modal yang sedang terbuka.
window.closeAllModals = function() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
};

// Ambil ulasan tersimpan; gunakan ulasan awal jika belum ada atau data gagal dibaca.
function getCommunityReviews() {
  try {
    const saved = localStorage.getItem('solo_community_reviews');
    return saved ? JSON.parse(saved) : soloData.initialReviews;
  } catch (e) {
    return soloData.initialReviews;
  }
}

// Tampilkan ulasan komunitas dan amankan teks pengguna sebelum dimasukkan ke HTML.
function initCommunityReviews() {
  const container = document.getElementById('communityReviewsList');
  if (!container) return;

  container.innerHTML = getCommunityReviews().map(r => `
    <div class="review-item-card">
      <div class="review-card-top">
        <span class="reviewer-name">${escapeHtml(r.name)}</span>
        <span class="rating-stars">${'★'.repeat(r.rating || 5)}</span>
      </div>
      <div class="review-target-place">
        <span>${escapeHtml(r.placeName)}</span>
        <span style="color: var(--gray-subtle);">(${escapeHtml(r.category)})</span>
      </div>
      <p class="review-text">"${escapeHtml(r.message)}"</p>
    </div>`).join('');
}

// Validasi rekomendasi, simpan ulasan, lalu perbarui papan komunitas.
function initRecommendationForm() {
  const form = document.getElementById('recommendationForm');
  const starPickers = document.querySelectorAll('.star-pick-item');
  const ratingInput = document.getElementById('ratingValue');

  starPickers.forEach(star => {
    // Pilihan bintang memperbarui nilai rating tersembunyi dan tampilan bintangnya.
    star.addEventListener('click', () => {
      const val = parseInt(star.getAttribute('data-star'), 10);
      ratingInput.value = val;
      starPickers.forEach((s, idx) => s.classList.toggle('active', idx < val));
    });
  });

  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('recName').value.trim();
    const email = document.getElementById('recEmail').value.trim();
    const category = document.getElementById('recCategory').value;
    const placeName = document.getElementById('recPlace').value.trim();
    const message = document.getElementById('recMessage').value.trim();
    const rating = parseInt(ratingInput.value, 10) || 5;

    if (!name || !email || !placeName || !message) {
      showToast('Peringatan Form', 'Mohon lengkapi seluruh field yang bertanda bintang (*).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Format Email Salah', 'Silakan masukkan alamat email yang valid.');
      return;
    }

    // Tambahkan ulasan terbaru di awal daftar dan simpan di penyimpanan browser.
    const reviews = getCommunityReviews();
    reviews.unshift({
      id: 'rev-' + Date.now(),
      name,
      email,
      category,
      placeName,
      rating,
      date: new Date().toISOString().split('T')[0],
      message
    });
    localStorage.setItem('solo_community_reviews', JSON.stringify(reviews));

    initCommunityReviews();
    form.reset();
    ratingInput.value = 5;
    starPickers.forEach(s => s.classList.add('active'));

    showToast('Rekomendasi Terkirim!', `Matur nuwun ${name}, rekomendasi "${placeName}" Anda telah tampil di papan.`);
  });
}

let audioCtx = null;
let isAudioPlaying = false;
let audioTimer = null;

// Menghubungkan tombol audio di halaman dengan fungsi putar dan berhenti.
function initAmbientAudio() {
  const audioBtn = document.getElementById('audioToggleBtn');
  if (!audioBtn) return;

  audioBtn.addEventListener('click', () => {
    if (!isAudioPlaying) {
      startGamelanAmbient();
      audioBtn.classList.add('playing');
      audioBtn.title = "Matikan k Latar Gamelan";
      showToast('Suasana Solo Aktif', 'Alunan gamelan pelog syahdu menemani perjalanan jelajah Anda.');
    } else {
      stopGamelanAmbient();
      audioBtn.classList.remove('playing');
      audioBtn.title = "Putar Musik Latar Gamelan Solo";
      showToast('Audio Dijeda', 'Musik latar dinonaktifkan.');
    }
  });
}

// Membuat suara sintetis langsung di browser menggunakan Web Audio API;
// tidak memerlukan file MP3 atau audio eksternal.
function startGamelanAmbient() {
  try {
    // AudioContext adalah mesin audio browser. Beberapa browser memakai nama webkitAudioContext.
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    isAudioPlaying = true;
    // Daftar frekuensi (Hz) nada yang dipilih acak untuk memberi nuansa skala pelog.
    const pelogScale = [261.63, 277.18, 329.63, 392.00, 415.30, 523.25, 554.37, 659.25];

    function playBell() {
      if (!isAudioPlaying || !audioCtx) return;

      // Oscillator menghasilkan nada, sedangkan GainNode mengatur volumenya.
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const freq = pelogScale[Math.floor(Math.random() * pelogScale.length)];

      // Gelombang sinus menghasilkan nada sederhana, bukan rekaman gamelan asli.
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Volume dinaikkan cepat lalu diturunkan perlahan agar bunyi terasa seperti denting.
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.5);

      osc.connect(gain);
      // Mengirim suara ke keluaran audio (misalnya speaker atau headphone).
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 3.6);

      // Menjadwalkan nada berikutnya dengan jeda acak 1,6–3,4 detik.
      audioTimer = setTimeout(playBell, 1600 + Math.random() * 1800);
    }

    playBell();
  } catch (err) {
    console.warn("Web Audio tidak didukung browser ini:", err);
  }
}

function stopGamelanAmbient() {
  isAudioPlaying = false;
  // Membatalkan jadwal nada berikutnya; nada yang sedang berbunyi selesai dengan sendirinya.
  if (audioTimer) clearTimeout(audioTimer);
}

// Membuat notifikasi sementara untuk memberi tahu hasil tindakan pengguna.
function showToast(title, message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
      </svg>
    </div>
    <div>
      <div class="toast-msg-title">${escapeHtml(title)}</div>
      <div class="toast-msg-text">${escapeHtml(message)}</div>
    </div>`;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Mengubah karakter khusus HTML agar teks pengguna tidak dianggap sebagai markup.
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
