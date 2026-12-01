/**
 * ==========================================================================
 * SALOVA FOREST CAFE — DATABASE & PENGATURAN MENU KULINER
 * File ini didesain khusus agar Anda dapat dengan mudah:
 *   1. Mengubah nama, harga, deskripsi, atau foto menu.
 *   2. Menambah menu baru (kopi, makanan, mocktail, pastry).
 *   3. Menghapus menu yang sedang tidak tersedia.
 * ==========================================================================
 * 
 * PANDUAN STRUKTUR DATA MENU:
 *   id            : ID unik menu (contoh: 'sig-5', 'food-4', 'pastry-3')
 *   name          : Nama menu yang tampil di kartu
 *   category      : Kategori sistem:
 *                     - 'signature'   : Signature Coffee
 *                     - 'manual-brew' : Manual Brew V60
 *                     - 'non-coffee'  : Non-Coffee & Refresher
 *                     - 'main-course' : Main Course & Bowls
 *                     - 'pastry'      : Bakery, Pastry & Camilan
 *   categoryLabel : Label teks kategori yang muncul di atas judul
 *   price         : Harga dalam Rupiah (angka tanpa titik/koma, contoh: 38000)
 *   badge         : Label aksen (contoh: 'Best Seller', "Chef's Special", 'Favorit', atau kosongkan '')
 *   desc          : Deskripsi cita rasa & komposisi bahan
 *   flavors       : Array aroma / rasa utama (contoh: ['Gula Aren', 'Creamy', 'Herbal'])
 *   image         : URL foto menu (Unsplash atau file lokal di assets/images/)
 * ==========================================================================
 */

const SALOVA_DEFAULT_MENU = [
  // ========================================================================
  // 1. SIGNATURE COFFEE
  // ========================================================================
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

  // ========================================================================
  // 2. REFRESHER & ARTISAN NON-COFFEE
  // ========================================================================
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

  // ========================================================================
  // 3. MAIN COURSE & BOWLS
  // ========================================================================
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

  // ========================================================================
  // 4. ARTISAN BAKERY & PASTRIES
  // ========================================================================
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

  // ========================================================================
  // 5. SNACKS / CAMILAN HUTAN
  // ========================================================================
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

/**
 * Fungsi Pengambilan Menu Aktif:
 * Memprioritaskan data kustom di localStorage jika pengelola telah mengedit lewat 'kelola-menu.html'.
 * Jika belum ada, menggunakan data standar di atas.
 */
function getSalovaMenu() {
  try {
    const custom = localStorage.getItem('salova_custom_menu');
    if (custom) {
      const parsed = JSON.parse(custom);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Gagal membaca custom menu dari localStorage, memuat default menu.', e);
  }
  return [...SALOVA_DEFAULT_MENU];
}

/**
 * Menyimpan data menu yang telah dimodifikasi ke localStorage
 */
function saveSalovaMenu(menuList) {
  try {
    localStorage.setItem('salova_custom_menu', JSON.stringify(menuList));
    return true;
  } catch (e) {
    console.error('Gagal menyimpan menu:', e);
    return false;
  }
}

/**
 * Mengembalikan menu ke pengaturan awal pabrik
 */
function resetSalovaMenu() {
  localStorage.removeItem('salova_custom_menu');
  return [...SALOVA_DEFAULT_MENU];
}
