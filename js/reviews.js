/**
 * SALOVA FOREST CAFE — REVIEWS & COMMUNITY SYSTEM
 */

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Dimas Wicaksono',
    category: 'wfc',
    categoryLabel: 'Pekerja WFC',
    rating: 5,
    date: '14 November 2026',
    text: 'Jujur ini tempat WFC terbaik di kawasan Sawahan, Nganjuk. Colokan listrik ada di hampir tiap meja, Wi-Fi tembus 90 Mbps stabil banget buat Zoom call. Ditambah udara sejuk pinus kaki Gunung Wilis, fokus kerja seharian tanpa AC sama sekali. Butterscotch Cream Coffee-nya juara!',
    helpful: 42
  },
  {
    id: 'rev-2',
    name: 'Anindya & Raka',
    category: 'pasangan',
    categoryLabel: 'Pasangan',
    rating: 5,
    date: '10 November 2026',
    text: 'Vibes sore harinya magis banget! Pas matahari mulai tenggelam di balik lembah pinus, lampu-lampu gantung temaram mulai menyala. Sangat tenang, hangat, dan estetik buat ngobrol dari hati ke hati. Truffle Wild Mushroom Toast dan Mocktail Wild Berry-nya super fresh.',
    helpful: 38
  },
  {
    id: 'rev-3',
    name: 'Keluarga Hendrawan',
    category: 'keluarga',
    categoryLabel: 'Keluarga',
    rating: 5,
    date: '03 November 2026',
    text: 'Bawa orang tua dan anak-anak ke sini sangat nyaman. Gazebo kayunya luas, udaranya segar bikin paru-paru bersih, dan ada area rumput aman untuk anak. Menu makanannya ramah keluarga, Nasi Goreng Kecombrang dan Pisang Goreng Madu Hutan wajib dicoba.',
    helpful: 29
  },
  {
    id: 'rev-4',
    name: 'Fikri Pratama',
    category: 'kopi',
    categoryLabel: 'Penikmat Kopi',
    rating: 5,
    date: '28 Oktober 2026',
    text: 'Sebagai home barista, saya apresiasi banget kurasi beans di sini. Single Origin Puntang Washed diseduh manual dengan profile extraction yang clean, acidity buah berry-nya dapet banget. Baristanya ramah dan berpengetahuan luas tentang origin lokal.',
    helpful: 19
  },
  {
    id: 'rev-5',
    name: 'Clara Michelle',
    category: 'wfc',
    categoryLabel: 'Pekerja WFC',
    rating: 4,
    date: '21 Oktober 2026',
    text: 'Suasana tenang bikin pikiran fresh buat nulis artikel. Kalau mau WFC tenang, saran saya datang pagi sekitar jam 9-11 saat kabut masih turun. Jangan lupa bawa jaket karena udaranya beneran sejuk!',
    helpful: 15
  },
  {
    id: 'rev-6',
    name: 'Bram & Maya',
    category: 'pasangan',
    categoryLabel: 'Pasangan',
    rating: 5,
    date: '15 Oktober 2026',
    text: 'Spot fotonya natural tanpa kesan norak, menyatu harmonis dengan kontur tanah dan pepohonan pinus. Stafnya sangat sopan dan tanggap. Reservasi via website langsung direspon cepat.',
    helpful: 24
  }
];

let allReviews = [];

document.addEventListener('DOMContentLoaded', () => {
  initReviewsSystem();
});

function initReviewsSystem() {
  loadReviews();
  renderReviews();
  initReviewFilters();
  initReviewModal();
}

function loadReviews() {
  try {
    const saved = localStorage.getItem('salova_community_reviews');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Perbarui salinan ulasan bawaan jika masih mengandung referensi lokasi lama
        let changed = false;
        allReviews = parsed.map(rev => {
          const freshDefault = INITIAL_REVIEWS.find(d => d.id === rev.id);
          if (freshDefault && /lembang|bandung|cikole/i.test(rev.text || '')) {
            changed = true;
            return { ...rev, text: freshDefault.text };
          }
          return rev;
        });
        if (changed) saveReviews();
        return;
      }
    }
    allReviews = [...INITIAL_REVIEWS];
    saveReviews();
  } catch (e) {
    allReviews = [...INITIAL_REVIEWS];
  }
}

function saveReviews() {
  localStorage.setItem('salova_community_reviews', JSON.stringify(allReviews));
}

let activeReviewFilter = 'all';

function renderReviews() {
  const container = document.querySelector('#reviewsGrid');
  if (!container) return;

  const filtered = allReviews.filter(rev => {
    return activeReviewFilter === 'all' || rev.category === activeReviewFilter;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
        <p style="font-family: var(--font-heading); font-size: 1.2rem; color: var(--color-forest-dark);">Belum ada ulasan untuk kategori ini.</p>
        <p style="color: var(--color-text-muted); font-size: 0.88rem; margin-top: 0.4rem;">Jadilah yang pertama membagikan cerita Anda!</p>
      </div>
    `;
    return;
  }

  const AVATAR_TONES = ['avatar-forest', 'avatar-sage', 'avatar-terracotta'];

  container.innerHTML = filtered.map((rev, index) => {
    const initials = rev.name
      .split(' ')
      .filter(n => /^[a-zA-Z0-9]/.test(n))
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
    const starsHtml = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
    const toneClass = AVATAR_TONES[index % AVATAR_TONES.length];

    return `
      <article class="review-card" data-id="${rev.id}">
        <div class="review-card-header">
          <div class="reviewer-meta">
            <div class="reviewer-avatar ${toneClass}">${initials}</div>
            <div>
              <div class="reviewer-name">${rev.name}</div>
              <span class="reviewer-tag">${rev.categoryLabel}</span>
            </div>
          </div>
          <div class="review-stars" aria-label="Rating ${rev.rating} dari 5 bintang">${starsHtml}</div>
        </div>
        <p class="review-text">"${rev.text}"</p>
        <div class="review-footer">
          <span>${rev.date}</span>
          <button type="button" class="btn-helpful" onclick="handleHelpful('${rev.id}', this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 10v12"></path>
              <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"></path>
            </svg>
            <span>Bermanfaat</span>
            <span class="helpful-count">(${rev.helpful})</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function initReviewFilters() {
  const filterBtns = document.querySelectorAll('.review-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeReviewFilter = btn.getAttribute('data-category') || 'all';
      renderReviews();
    });
  });
}

function handleHelpful(id, btnEl) {
  if (btnEl.classList.contains('voted')) return;

  const rev = allReviews.find(r => r.id === id);
  if (rev) {
    rev.helpful += 1;
    saveReviews();
    btnEl.classList.add('voted');
    const countEl = btnEl.querySelector('.helpful-count');
    if (countEl) countEl.textContent = `(${rev.helpful})`;
    if (typeof showToast === 'function') {
      showToast('Terima kasih atas tanggapan Anda!', 'success');
    }
  }
}

function initReviewModal() {
  const openBtn = document.querySelector('#btnOpenReviewModal');
  const modal = document.querySelector('#reviewModal');
  const closeBtn = modal?.querySelector('.modal-close-btn');
  const form = document.querySelector('#newReviewForm');
  const starIcons = modal?.querySelectorAll('.star-rating-select span');

  let selectedRating = 5;

  openBtn?.addEventListener('click', () => {
    modal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function closeModal() {
    modal?.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Star selector
  starIcons?.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.getAttribute('data-value') || '5', 10);
      updateStarUI(selectedRating);
    });
  });

  function updateStarUI(val) {
    starIcons?.forEach(s => {
      const starVal = parseInt(s.getAttribute('data-value') || '0', 10);
      s.style.color = starVal <= val ? '#F5A623' : '#D8CEBC';
    });
  }

  // Handle Form Submit
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('#inputReviewName')?.value.trim();
    const catSelect = document.querySelector('#inputReviewCategory');
    const category = catSelect?.value || 'kopi';
    const categoryLabel = catSelect?.options[catSelect.selectedIndex]?.text || 'Pengunjung';
    const text = document.querySelector('#inputReviewText')?.value.trim();

    if (!name || !text) {
      if (typeof showToast === 'function') {
        showToast('Mohon isi nama dan ulasan Anda.');
      }
      return;
    }

    const newRev = {
      id: 'rev-' + Date.now(),
      name: name,
      category: category,
      categoryLabel: categoryLabel,
      rating: selectedRating,
      date: 'Hari ini',
      text: text,
      helpful: 1
    };

    allReviews.unshift(newRev);
    saveReviews();
    renderReviews();
    closeModal();
    form.reset();

    if (typeof showToast === 'function') {
      showToast('Terima kasih! Ulasan Anda telah berhasil diterbitkan.', 'success');
    }
  });
}
