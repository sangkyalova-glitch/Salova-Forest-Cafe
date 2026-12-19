/**
 * SALOVA FOREST CAFE — MENU & INTERACTIVE ORDER DRAWER
 * Data menu dimuat secara dinamis dari 'js/menu-data.js'
 */

// Membaca data menu aktif (dari localStorage jika telah diubah di kelola-menu.html, atau default menu)
let SALOVA_MENU_DATA = (typeof getSalovaMenu === 'function')
  ? getSalovaMenu()
  : (typeof SALOVA_DEFAULT_MENU !== 'undefined' ? [...SALOVA_DEFAULT_MENU] : []);

// Shopping Cart / Order State
let currentOrder = [];

document.addEventListener('DOMContentLoaded', () => {
  initMenuPage();
  initOrderDrawer();
  loadSavedOrder();
});

/* ==========================================================================
   1. MENU FILTER & SEARCH
   ========================================================================== */
function initMenuPage() {
  const menuGrid = document.querySelector('#menuGrid');
  if (!menuGrid) return;

  // Pastikan membaca data menu terbaru
  if (typeof getSalovaMenu === 'function') {
    SALOVA_MENU_DATA = getSalovaMenu();
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.querySelector('#menuSearchInput');

  let activeCategory = 'all';
  let searchQuery = '';

  function renderFilteredMenu() {
    const filtered = SALOVA_MENU_DATA.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.flavors.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
          <p style="font-size: 1.2rem; color: var(--color-forest-dark); font-family: var(--font-heading); margin-bottom: 0.5rem;">
            Tidak ada menu yang cocok dengan pencarian Anda
          </p>
          <p style="color: var(--color-text-muted); font-size: 0.9rem;">Coba kata kunci lain atau pilih kategori Semua.</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered.map(item => `
      <article class="menu-card" data-id="${item.id}">
        <div class="menu-card-img-wrapper">
          <img src="${item.image}" alt="${item.name}" class="menu-card-img" loading="lazy">
          ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
        </div>
        <div class="menu-card-body">
          <span class="menu-card-category">${item.categoryLabel}</span>
          <div class="menu-card-header">
            <h3 class="menu-card-title">${item.name}</h3>
            <span class="menu-card-price">Rp ${item.price.toLocaleString('id-ID')}</span>
          </div>
          <p class="menu-card-desc">${item.desc}</p>
          <div class="menu-flavor-tags">
            ${item.flavors.map(f => `<span class="flavor-tag">${f}</span>`).join('')}
          </div>
          <div class="menu-card-actions">
            <button class="btn-add-order" onclick="addToOrder('${item.id}')">
              <span>+</span> Tambah ke Pesanan
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category') || 'all';
      renderFilteredMenu();
    });
  });

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderFilteredMenu();
  });

  // Initial render
  renderFilteredMenu();
}

/* ==========================================================================
   2. INTERACTIVE ORDER DRAWER / BILL ESTIMATOR
   ========================================================================== */
function initOrderDrawer() {
  const toggleBtn = document.querySelector('.order-drawer-toggle');
  const drawer = document.querySelector('.order-drawer');
  const backdrop = document.querySelector('.order-drawer-backdrop');
  const closeBtn = document.querySelector('.order-drawer-close');

  function openOrderDrawer() {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeOrderDrawer() {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Expose to window so other elements can open the drawer
  window.openOrderDrawer = openOrderDrawer;

  toggleBtn?.addEventListener('click', openOrderDrawer);
  closeBtn?.addEventListener('click', closeOrderDrawer);
  backdrop?.addEventListener('click', closeOrderDrawer);

  // Set minimum date to today for drawer reservation
  const dateInput = document.getElementById('drawerResDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    if (!dateInput.value) dateInput.value = today;
  }

  const whatsappCheckoutBtn = document.querySelector('#btnOrderWhatsApp');
  whatsappCheckoutBtn?.addEventListener('click', handleWhatsAppCheckout);
}

function addToOrder(itemId) {
  const item = SALOVA_MENU_DATA.find(m => m.id === itemId);
  if (!item) return;

  const existing = currentOrder.find(i => i.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    currentOrder.push({
      id: item.id,
      name: item.name,
      categoryLabel: item.categoryLabel || '',
      variant: Array.isArray(item.flavors) && item.flavors.length > 0 ? item.flavors.slice(0, 2).join(' · ') : (item.categoryLabel || ''),
      price: item.price,
      qty: 1
    });
  }

  saveOrder();
  renderOrderDrawer();
  if (typeof showToast === 'function') {
    showToast(`Ditambahkan: ${item.name}`, 'success');
  }
}

function updateOrderQty(itemId, delta) {
  const index = currentOrder.findIndex(i => i.id === itemId);
  if (index === -1) return;

  currentOrder[index].qty += delta;
  if (currentOrder[index].qty <= 0) {
    currentOrder.splice(index, 1);
  }

  saveOrder();
  renderOrderDrawer();
}

function renderOrderDrawer() {
  const container = document.querySelector('.order-drawer-items');
  const badgeCounts = document.querySelectorAll('.order-badge-count');
  const subtotalEl = document.querySelector('#orderSubtotal');
  const taxEl = document.querySelector('#orderTax');
  const totalEl = document.querySelector('#orderTotal');

  const totalCount = currentOrder.reduce((acc, i) => acc + i.qty, 0);
  badgeCounts.forEach(b => {
    b.textContent = totalCount;
    b.style.display = totalCount > 0 ? 'flex' : 'none';
  });

  if (!container) return;

  if (currentOrder.length === 0) {
    container.innerHTML = `
      <div class="order-empty-state">
        <p style="font-size: 2.2rem; margin-bottom: 0.75rem;">🍃</p>
        <p style="font-weight: 600; color: var(--color-forest-dark); margin-bottom: 0.35rem;">Daftar Pesanan Masih Kosong</p>
        <p style="font-size: 0.85rem;">Pilih minuman atau hidangan favorit Anda dari katalog menu.</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = 'Rp 0';
    if (taxEl) taxEl.textContent = 'Rp 0';
    if (totalEl) totalEl.textContent = 'Rp 0';
    return;
  }

  const subtotal = currentOrder.reduce((acc, i) => acc + (i.price * i.qty), 0);
  const tax = Math.round(subtotal * 0.10); // 10% PB1 Restoran
  const total = subtotal + tax;

  if (subtotalEl) subtotalEl.textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
  if (taxEl) taxEl.textContent = `Rp ${tax.toLocaleString('id-ID')}`;
  if (totalEl) totalEl.textContent = `Rp ${total.toLocaleString('id-ID')}`;

  container.innerHTML = currentOrder.map(item => {
    const catalogMatch = SALOVA_MENU_DATA.find(m => m.id === item.id);
    const noteText = item.variant || item.categoryLabel || (catalogMatch ? (catalogMatch.flavors?.[0] || catalogMatch.categoryLabel) : 'Menu Pilihan');
    const lineSubtotal = (item.price * item.qty).toLocaleString('id-ID');

    return `
      <div class="order-item-row">
        <div class="order-item-info">
          <div class="order-item-name">${item.name}</div>
          <div class="order-item-meta">${noteText} · Rp ${item.price.toLocaleString('id-ID')}</div>
        </div>
        <div class="order-item-right">
          <div class="order-item-subtotal">Rp ${lineSubtotal}</div>
          <div class="order-qty-controls">
            <button type="button" class="qty-btn" onclick="updateOrderQty('${item.id}', -1)" aria-label="Kurangi jumlah ${item.name}">−</button>
            <span class="qty-display">${item.qty}</span>
            <button type="button" class="qty-btn" onclick="updateOrderQty('${item.id}', 1)" aria-label="Tambah jumlah ${item.name}">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function handleWhatsAppCheckout() {
  const nameInput = document.getElementById('drawerResName');
  const timeSelect = document.getElementById('drawerResTime');
  const dateInput = document.getElementById('drawerResDate');
  const zoneSelect = document.getElementById('drawerResZone');
  const guestsSelect = document.getElementById('drawerResGuests');

  const custName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Tamu Salova';
  const resTime = timeSelect ? timeSelect.value : '16:30 WIB (Sunset)';
  const resDate = (dateInput && dateInput.value) ? dateInput.value : new Date().toISOString().split('T')[0];
  const resZone = zoneSelect ? zoneSelect.value : 'Pine Deck Open Air';
  const resGuests = guestsSelect ? guestsSelect.value : '1-2 Orang';

  let formattedDate = resDate;
  try {
    const d = new Date(resDate);
    formattedDate = d.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  } catch (e) {}

  let message = `*RESERVASI MEJA & PESANAN — SALOVA FOREST CAFE*\n\n`;
  message += `Halo Salova Forest Cafe, saya ingin reservasi meja & memesan menu:\n\n`;
  message += `• *Nama Pemesan:* ${custName}\n`;
  message += `• *Tanggal Kedatangan:* ${formattedDate}\n`;
  message += `• *Jam Kunjungan:* ${resTime}\n`;
  message += `• *Pilihan Area Meja:* ${resZone}\n`;
  message += `• *Jumlah Tamu:* ${resGuests}\n\n`;

  if (currentOrder.length > 0) {
    const subtotal = currentOrder.reduce((acc, i) => acc + (i.price * i.qty), 0);
    const tax = Math.round(subtotal * 0.10);
    const total = subtotal + tax;

    message += `*DAFTAR PESANAN MENU:*\n`;
    currentOrder.forEach((item, idx) => {
      message += `${idx + 1}. ${item.name} (${item.qty}x) — Rp ${(item.price * item.qty).toLocaleString('id-ID')}\n`;
    });
    message += `\nSubtotal Menu: Rp ${subtotal.toLocaleString('id-ID')}\n`;
    message += `PB1 Restoran (10%): Rp ${tax.toLocaleString('id-ID')}\n`;
    message += `*TOTAL ESTIMASI: Rp ${total.toLocaleString('id-ID')}*\n\n`;
  } else {
    message += `_(Belum memilih menu makanan/minuman, hanya reservasi meja terlebih dahulu)_\n\n`;
  }

  message += `Mohon konfirmasi ketersediaan meja pada jam kunjungan tersebut. Terima kasih! 🌲☕`;

  const phone = '6282132647158';
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  if (typeof showToast === 'function') {
    showToast('Mengarahkan reservasi & pesanan ke WhatsApp Salova...', 'success');
  }

  window.open(url, '_blank');
}

function saveOrder() {
  localStorage.setItem('salova_order_items', JSON.stringify(currentOrder));
}

function loadSavedOrder() {
  try {
    const saved = localStorage.getItem('salova_order_items');
    if (saved) {
      currentOrder = JSON.parse(saved);
      renderOrderDrawer();
    }
  } catch (e) {
    console.error('Error loading order:', e);
  }
}
