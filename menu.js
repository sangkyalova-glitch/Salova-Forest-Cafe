/**
 * SALOVA FOREST CAFE — MENU & INTERACTIVE ORDER DRAWER
 * Data menu dimuat secara dinamis dari 'js/menu-data.js'
 */

// Membaca data menu aktif (dari localStorage jika telah diubah di kelola-menu.html, atau default menu)
let SALOVA_MENU_DATA = (typeof getSalovaMenu === 'function') ? getSalovaMenu() : [
  // --- SIGNATURE COFFEE ---
  {
    id: 'sig-1',
    name: 'Kopi Pinus Nira',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 36000,
    badge: 'Best Seller',
    desc: 'Espresso double shot dipadukan susu oat kental, nira aren murni organik, serta distilasi aroma rosemary pinus segar.',
    flavors: ['Gula Aren', 'Pine Herbal', 'Creamy'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sig-2',
    name: 'Salova Mountain Pour Over',
    category: 'manual-brew',
    categoryLabel: 'Manual Brew',
    price: 38000,
    badge: "Barista's Pick",
    desc: 'Biji kopi pilihan Single Origin Gunung Puntang Full Washed diseduh manual dengan rasio presisi menggunakan Hario V60.',
    flavors: ['Wild Berries', 'Black Tea', 'Jasmine Bloom'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sig-3',
    name: 'Cinnamon Cloud Latte',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 37000,
    badge: 'Favorit Hangat',
    desc: 'Caffè latte lembut disajikan dengan foam susu tebal beraroma kayu manis pegunungan dan taburan pala parut.',
    flavors: ['Sweet Cinnamon', 'Nutty', 'Velvety'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sig-4',
    name: 'Gayo Wine Coffee Manual Brew',
    category: 'manual-brew',
    categoryLabel: 'Manual Brew',
    price: 42000,
    badge: 'Limited Bean',
    desc: 'Proses fermentasi alami anaerobik dari dataran tinggi Aceh Gayo menghasilkan aroma buah matang eksotis tanpa alkohol.',
    flavors: ['Ripe Grape', 'Dark Raisin', 'Dark Cocoa'],
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80'
  },

  // --- REFRESHER & NON-COFFEE ---
  {
    id: 'non-1',
    name: 'Forest Mist Matcha Latte',
    category: 'non-coffee',
    categoryLabel: 'Artisan Non-Coffee',
    price: 38000,
    badge: 'Popular',
    desc: 'Matcha Uji ceremonial grade di-whisk dengan susu oat organik dan sentuhan sirup vanilla bean alami.',
    flavors: ['Earthy', 'Umami', 'Silky Sweet'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'non-2',
    name: 'Wild Berry Botanical Fizz',
    category: 'non-coffee',
    categoryLabel: 'Botanical Mocktail',
    price: 34000,
    badge: 'Segar & Asam',
    desc: 'Cold-steeped bunga rosela, buah cranberry segar, madu hutan liar, sparkling soda, dan tangkai thyme.',
    flavors: ['Floral Tart', 'Bubbly', 'Herbal Thyme'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'non-3',
    name: 'Wedang Rempah Pinus Salova',
    category: 'non-coffee',
    categoryLabel: 'Minuman Tradisional',
    price: 30000,
    badge: 'Penghangat Tubuh',
    desc: 'Rebusan jahe merah bakar, serai geprek, cengkeh, kayu manis, dan gula batu aren murni. Pas dinikmati saat udara berkabut.',
    flavors: ['Spicy Warm', 'Citronella', 'Sweet Herbal'],
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80'
  },

  // --- MAIN COURSE & BOWLS ---
  {
    id: 'food-1',
    name: 'Smoked Brisket Pinus Rice Bowl',
    category: 'main-course',
    categoryLabel: 'Main Course',
    price: 58000,
    badge: "Chef's Signature",
    desc: 'Daging sapi brisket asap selama 12 jam dengan kayu pinus, disajikan di atas nasi daun jeruk hangat, telur mata sapi, dan sambal matah.',
    flavors: ['Smoky Beef', 'Sambal Segar', 'Daun Jeruk'],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'food-2',
    name: 'Nasi Goreng Kecombrang Salova',
    category: 'main-course',
    categoryLabel: 'Main Course',
    price: 48000,
    badge: 'Favorit Pengunjung',
    desc: 'Nasi goreng harum bunga kecombrang segar, suwiran ayam kampung bakar madu, emping melinjo, dan telur ceplok krispi.',
    flavors: ['Aromatic Kecombrang', 'Gurih Nagih', 'Crispy'],
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'food-3',
    name: 'Truffle Wild Mushroom Toast',
    category: 'main-course',
    categoryLabel: 'Artisan Brunch / WFC',
    price: 49000,
    badge: 'WFC Choice',
    desc: 'Roti sourdough gandum panggang dengan tumisan aneka jamur liar, minyak truffle putih, saus parmesan, dan poached egg.',
    flavors: ['Rich Truffle', 'Earthy Mushrooms', 'Crusty Sourdough'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80'
  },

  // --- ARTISAN BAKERY & PASTRIES ---
  {
    id: 'pastry-1',
    name: 'Caramelized Apple Cinnamon Croissant',
    category: 'pastry',
    categoryLabel: 'Artisan Bakery',
    price: 34000,
    badge: 'Freshly Baked',
    desc: 'Croissant renyah berlapis butter Prancis dengan isian apel panggang kayu manis madu dan taburan almond panggang.',
    flavors: ['Flaky Butter', 'Sweet Apple', 'Crunchy Almond'],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pastry-2',
    name: 'Sourdough Cinnamon Morning Bun',
    category: 'pastry',
    categoryLabel: 'Artisan Bakery',
    price: 32000,
    badge: 'Teman Ngopi',
    desc: 'Roti sourdough lembut yang digulung dengan brown sugar, rempah kayu manis Cikole, dan glazed vanilla glaze tipis.',
    flavors: ['Brown Sugar', 'Cinnamon Spice', 'Soft Dough'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },

  // --- SNACKS / CAMILAN HUTAN ---
  {
    id: 'snack-1',
    name: 'Pisang Goreng Madu Hutan',
    category: 'pastry',
    categoryLabel: 'Camilan Hutan',
    price: 28000,
    badge: 'Camilan Hangat',
    desc: 'Pisang kepok manis digoreng krispi karamel alami, disajikan dengan cocolan madu hutan murni dan parutan keju tua.',
    flavors: ['Caramel Banana', 'Forest Honey', 'Savoury Cheese'],
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'snack-2',
    name: 'Tahu Cabe Garam Cikole',
    category: 'pastry',
    categoryLabel: 'Camilan Hutan',
    price: 26000,
    badge: 'Gurih Pedas',
    desc: 'Tahu sutra krispi lembut berbalut racikan bawang putih cincang gurih, cabai rawit pedas, dan daun bawang renyah.',
    flavors: ['Crispy Garlic', 'Spicy Chili', 'Tender Tofu'],
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80'
  }
];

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

  container.innerHTML = currentOrder.map(item => `
    <div class="order-item-row">
      <div class="order-item-info">
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-price">Rp ${item.price.toLocaleString('id-ID')} × ${item.qty} = Rp ${(item.price * item.qty).toLocaleString('id-ID')}</div>
      </div>
      <div class="order-qty-controls">
        <button class="qty-btn" onclick="updateOrderQty('${item.id}', -1)">−</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" onclick="updateOrderQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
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
