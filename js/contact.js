/**
 * SALOVA FOREST CAFE — CONTACT, FAQ & COMPLAINT FORM SCRIPT
 * Menghubungkan Formulir Komplain, Kritik & Saran dengan data menu (js/menu-data.js)
 * serta meneruskan pesan terstruktur ke WhatsApp resmi (+62 821-3264-7158).
 */

document.addEventListener('DOMContentLoaded', () => {
  initFaqAccordion();
  initContactComplaintForm();
  initCopyGpsCoordinates();
});

/* ==========================================================================
   1. FAQ ACCORDION (ANTI-CLIPPING)
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerEl = item.querySelector('.faq-answer');
    if (!questionBtn || !answerEl) return;

    // Bersihkan inline max-height lama agar tidak memotong teks jawaban
    answerEl.style.maxHeight = '';
    questionBtn.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(other => {
        other.classList.remove('active');
        const btn = other.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   2. FORMULIR KOMPLAIN, KRITIK & SARAN (TERHUBUNG MENU)
   ========================================================================== */
function initContactComplaintForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const WA_NUMBER = '6282132647158';

  const TOPIC_META = {
    komplain: {
      label: 'Komplain Resto',
      messageLabel: 'Isi Deskripsi Keluhan',
      placeholder: 'Ceritakan kronologi kejadian, tanggal/jam kunjungan, atau detail kendala pesanan agar tim kami dapat segera menindaklanjuti...'
    },
    'tanya-menu': {
      label: 'Tanya Menu',
      messageLabel: 'Pertanyaan Seputar Menu',
      placeholder: 'Tanyakan komposisi bahan, opsi minuman panas/dingin, tingkat kemanisan, alergen, atau rekomendasi pairing menu Salova...'
    },
    saran: {
      label: 'Saran Layanan',
      messageLabel: 'Isi Saran & Masukan Layanan',
      placeholder: 'Bagikan ide atau masukan Anda terkait keramahan tim, kenyamanan area hutan pinus, fasilitas Wi-Fi, maupun pengalaman berkunjung...'
    },
    reservasi: {
      label: 'Reservasi & Acara',
      messageLabel: 'Detail Kebutuhan Reservasi / Acara',
      placeholder: 'Tuliskan perkiraan tanggal kunjungan, jumlah tamu, pilihan area (Glasshouse / Pine Deck / Gazebo), atau konsep acara Anda...'
    }
  };

  const AREA_META = {
    kasir: {
      label: 'Kasir & Staf',
      desc: 'Kendala ketepatan transaksi, keramahan pelayanan kasir/pramusaji, atau informasi promo & pembayaran.'
    },
    makanan: {
      label: 'Makanan & Minuman',
      desc: 'Ketidaksesuaian cita rasa, suhu sajian, ukuran porsi, tingkat kematangan, atau kesegaran hidangan.'
    },
    antrean: {
      label: 'Pesanan & Antrean',
      desc: 'Waktu tunggu penyajian terlalu lama, item pesanan tertukar, atau pesanan yang diterima kurang lengkap.'
    },
    kebersihan: {
      label: 'Kebersihan & Area',
      desc: 'Kenyamanan meja dan kursi, kebersihan toilet/mushalla, pencahayaan, atau kondisi area parkir.'
    }
  };

  const topicButtons = document.querySelectorAll('[data-topic]');
  const complaintSection = document.getElementById('complaintOnlyFields');
  const categoryButtons = document.querySelectorAll('[data-menu-cat]');
  const menuSearchInput = document.getElementById('complaintMenuSearch');
  const menuGrid = document.getElementById('complaintMenuGrid');
  const selectedCountEl = document.getElementById('selectedMenuCount');
  const selectedBar = document.getElementById('selectedMenuChipsBar');
  const selectedChipsEl = document.getElementById('selectedMenuChips');
  const clearSelectedBtn = document.getElementById('clearSelectedMenusBtn');
  const areaButtons = document.querySelectorAll('[data-complaint-area]');
  const areaDescEl = document.getElementById('complaintAreaDescText');
  const messageLabelEl = document.getElementById('contactMessageLabel');
  const messageInputEl = document.getElementById('contactMessage');

  const menuData = typeof getSalovaMenu === 'function' ? getSalovaMenu() : [];

  const state = {
    topic: 'komplain',
    category: 'all',
    search: '',
    selectedIds: [],
    area: 'makanan'
  };

  function formatRupiah(num) {
    const val = Number(num) || 0;
    return 'Rp ' + val.toLocaleString('id-ID');
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateTopicUI() {
    const meta = TOPIC_META[state.topic] || TOPIC_META.komplain;

    topicButtons.forEach(btn => {
      const isSelected = btn.getAttribute('data-topic') === state.topic;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (complaintSection) {
      const showComplaint = state.topic === 'komplain';
      complaintSection.hidden = !showComplaint;
      complaintSection.classList.toggle('is-hidden', !showComplaint);
    }

    if (messageLabelEl) {
      messageLabelEl.innerHTML = `${escapeHtml(meta.messageLabel)} <span class="req">*</span>`;
    }
    if (messageInputEl) {
      messageInputEl.setAttribute('placeholder', meta.placeholder);
    }
  }

  function updateAreaUI() {
    const areaInfo = AREA_META[state.area] || AREA_META.makanan;

    areaButtons.forEach(btn => {
      const isSelected = btn.getAttribute('data-complaint-area') === state.area;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (areaDescEl) {
      areaDescEl.textContent = areaInfo.desc;
    }
  }

  function renderSelectedChips() {
    const count = state.selectedIds.length;
    if (selectedCountEl) {
      selectedCountEl.textContent = `${count} dipilih`;
    }

    if (!selectedBar || !selectedChipsEl) return;

    if (count === 0) {
      selectedBar.hidden = true;
      selectedChipsEl.innerHTML = '';
      return;
    }

    selectedBar.hidden = false;
    selectedChipsEl.innerHTML = state.selectedIds
      .map(id => {
        const item = menuData.find(m => m.id === id);
        if (!item) return '';
        return `
          <span class="selected-menu-chip">
            <span class="selected-chip-text">${escapeHtml(item.name)} <small>(${escapeHtml(formatRupiah(item.price))})</small></span>
            <button type="button" class="selected-chip-remove" data-remove-menu="${escapeHtml(item.id)}" aria-label="Hapus ${escapeHtml(item.name)}">&times;</button>
          </span>
        `;
      })
      .join('');
  }

  function renderMenuGrid() {
    if (!menuGrid) return;

    const query = state.search.trim().toLowerCase();
    const filtered = menuData.filter(item => {
      const matchCat = state.category === 'all' || item.category === state.category;
      const matchSearch =
        !query ||
        (item.name && item.name.toLowerCase().includes(query)) ||
        (item.categoryLabel && item.categoryLabel.toLowerCase().includes(query)) ||
        (item.desc && item.desc.toLowerCase().includes(query));
      return matchCat && matchSearch;
    });

    if (!filtered.length) {
      menuGrid.innerHTML = `
        <div class="complaint-menu-empty">
          Tidak ada menu yang sesuai dengan pencarian atau kategori saat ini.
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered
      .map(item => {
        const isSelected = state.selectedIds.includes(item.id);
        return `
          <button
            type="button"
            class="complaint-menu-item${isSelected ? ' is-selected' : ''}"
            data-menu-id="${escapeHtml(item.id)}"
            aria-pressed="${isSelected ? 'true' : 'false'}"
          >
            <img
              src="${escapeHtml(item.image || 'assets/images/Butterscotch coffee.jpeg')}"
              alt="${escapeHtml(item.name)}"
              class="complaint-menu-thumb"
              loading="lazy"
            >
            <span class="complaint-menu-meta">
              <span class="complaint-menu-name">${escapeHtml(item.name)}</span>
              <span class="complaint-menu-sub">
                <span class="complaint-menu-cat">${escapeHtml(item.categoryLabel || item.category)}</span>
                <span class="complaint-menu-dot" aria-hidden="true">&middot;</span>
                <span class="complaint-menu-price">${escapeHtml(formatRupiah(item.price))}</span>
              </span>
            </span>
            <span class="complaint-menu-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
          </button>
        `;
      })
      .join('');
  }

  function syncMenuGridSelection() {
    if (!menuGrid) return;
    menuGrid.querySelectorAll('[data-menu-id]').forEach(btn => {
      const id = btn.getAttribute('data-menu-id');
      const isSelected = state.selectedIds.includes(id);
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function toggleMenuId(id) {
    const idx = state.selectedIds.indexOf(id);
    if (idx === -1) {
      state.selectedIds.push(id);
    } else {
      state.selectedIds.splice(idx, 1);
    }
    renderSelectedChips();
    syncMenuGridSelection();
  }

  // Event: Topic Pills
  topicButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextTopic = btn.getAttribute('data-topic');
      if (!nextTopic || nextTopic === state.topic) return;
      state.topic = nextTopic;
      updateTopicUI();
    });
  });

  // Event: Category Filter Pills
  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-menu-cat') || 'all';
      state.category = cat;
      categoryButtons.forEach(b => {
        const active = b.getAttribute('data-menu-cat') === cat;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderMenuGrid();
    });
  });

  // Event: Search inside Menu Picker
  menuSearchInput?.addEventListener('input', e => {
    state.search = e.target.value || '';
    renderMenuGrid();
  });

  // Event: Click Menu Item Card (delegated)
  menuGrid?.addEventListener('click', e => {
    const itemBtn = e.target.closest('[data-menu-id]');
    if (!itemBtn) return;
    const id = itemBtn.getAttribute('data-menu-id');
    if (id) toggleMenuId(id);
  });

  // Event: Remove Individual Chip (delegated)
  selectedChipsEl?.addEventListener('click', e => {
    const removeBtn = e.target.closest('[data-remove-menu]');
    if (!removeBtn) return;
    const id = removeBtn.getAttribute('data-remove-menu');
    if (id) {
      state.selectedIds = state.selectedIds.filter(itemId => itemId !== id);
      renderSelectedChips();
      syncMenuGridSelection();
    }
  });

  // Event: Clear All Selected Menu Items
  clearSelectedBtn?.addEventListener('click', () => {
    state.selectedIds = [];
    renderSelectedChips();
    syncMenuGridSelection();
  });

  // Event: Complaint Area Pills
  areaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const area = btn.getAttribute('data-complaint-area');
      if (!area) return;
      state.area = area;
      updateAreaUI();
    });
  });

  // Event: Form Submit -> WhatsApp
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value.trim() || '';
    const phone = document.getElementById('contactPhone')?.value.trim() || '';
    const message = messageInputEl?.value.trim() || '';

    if (!name || !phone || !message) {
      if (typeof showToast === 'function') {
        showToast('Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Isi Pesan Anda.', 'warning');
      }
      return;
    }

    const topicMeta = TOPIC_META[state.topic] || TOPIC_META.komplain;
    let waText = `*${topicMeta.label.toUpperCase()} — SALOVA FOREST CAFE*\n\n`;
    waText += `Halo tim Salova Forest Cafe, berikut detail ${topicMeta.label.toLowerCase()} dari pengunjung:\n\n`;
    waText += `• *Topik:* ${topicMeta.label}\n`;
    waText += `• *Nama Lengkap:* ${name}\n`;
    waText += `• *Nomor WhatsApp:* ${phone}\n`;

    if (state.topic === 'komplain') {
      const areaInfo = AREA_META[state.area] || AREA_META.makanan;
      waText += `• *Area Keluhan:* ${areaInfo.label}\n`;
      if (state.selectedIds.length > 0) {
        waText += `\n*Menu Terkait:*\n`;
        state.selectedIds.forEach((id, idx) => {
          const item = menuData.find(m => m.id === id);
          if (item) {
            waText += `${idx + 1}. ${item.name} (${item.categoryLabel || item.category} — ${formatRupiah(item.price)})\n`;
          }
        });
      } else {
        waText += `• *Menu Terkait:* Tidak memilih menu spesifik\n`;
      }
    }

    waText += `\n*Isi Deskripsi / Masukan:*\n"${message}"\n\n`;
    waText += `Terima kasih atas perhatian dan tindak lanjutnya.`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;

    if (typeof showToast === 'function') {
      showToast(`Terima kasih, ${name}! Mengarahkan pesan Anda ke WhatsApp Salova...`, 'success');
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    form.reset();
    state.selectedIds = [];
    state.search = '';
    if (menuSearchInput) menuSearchInput.value = '';
    renderSelectedChips();
    renderMenuGrid();
  });

  // Initial render
  updateTopicUI();
  updateAreaUI();
  renderSelectedChips();
  renderMenuGrid();
}

/* ==========================================================================
   3. SALIN KOORDINAT GPS
   ========================================================================== */
function initCopyGpsCoordinates() {
  const copyBtn = document.getElementById('copyGpsBtn');
  if (!copyBtn) return;

  const labelEl = copyBtn.querySelector('span');
  const defaultLabel = labelEl ? labelEl.textContent : 'Salin Koordinat GPS';

  function notifyCopied(coords) {
    if (typeof showToast === 'function') {
      showToast(`Koordinat GPS (${coords}) berhasil disalin!`, 'success');
    }
    if (labelEl) {
      labelEl.textContent = 'Koordinat Tersalin';
      setTimeout(() => {
        labelEl.textContent = defaultLabel;
      }, 2200);
    }
  }

  copyBtn.addEventListener('click', async () => {
    const coords = copyBtn.getAttribute('data-coords') || '-7.7346, 111.8256';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(coords);
        notifyCopied(coords);
        return;
      }
    } catch (_) {
      // Fallback to execCommand below
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = coords;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(tempInput);

    if (copied) {
      notifyCopied(coords);
    } else if (typeof showToast === 'function') {
      showToast(`Koordinat GPS Salova: ${coords}`, 'normal');
    }
  });
}
