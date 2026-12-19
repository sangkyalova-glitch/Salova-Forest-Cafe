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

const SALOVA_MENU_VERSION = '2026-assets-v1';

const SALOVA_DEFAULT_MENU = [
  // ========================================================================
  // 1. SIGNATURE COFFEE
  // ========================================================================
  {
    id: 'sig-1',
    name: 'Butterscotch Cream Coffee',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 36000,
    badge: 'Best Seller',
    desc: 'Espresso double shot berpadu susu segar dingin, sirup butterscotch karamel gurih, foam lembut, dan taburan crumble renyah.',
    flavors: ['Butterscotch', 'Creamy Foam', 'Caramel Crunch'],
    image: 'assets/images/Butterscotch coffee.jpeg'
  },
  {
    id: 'sig-2',
    name: 'Pandan Coconut Iced Coffee',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 38000,
    badge: 'Signature Salova',
    desc: 'Perpaduan unik espresso bold, santan kelapa gurih, dan ekstrak daun pandan wangi yang menyegarkan di tengah udara pinus.',
    flavors: ['Pandan Wangi', 'Coconut Cream', 'Bold Espresso'],
    image: 'assets/images/Vietnamese Pandan Coconut Iced Coffee - Tasty Coffee Tales.jpeg'
  },
  {
    id: 'sig-3',
    name: 'Dirty Matcha Latte',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 39000,
    badge: "Barista's Pick",
    desc: 'Matcha ceremonial grade berlapis susu segar dingin yang disiram shot espresso hangat penuh karakter.',
    flavors: ['Earthy Matcha', 'Bold Espresso', 'Silky Milk'],
    image: 'assets/images/Dirty Matcha Latte _ Creamy Matcha Meets Bold Espresso - Etsy.jpeg'
  },
  {
    id: 'sig-4',
    name: 'Cozy Cinnamon Maple Latte',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 37000,
    badge: 'Favorit Hangat',
    desc: 'Latte hangat dengan manis alami sirup maple, whipped cream lembut, dan taburan kayu manis pegunungan yang harum.',
    flavors: ['Sweet Maple', 'Warm Cinnamon', 'Velvety'],
    image: 'assets/images/Cozy Cinnamon Maple Latte_ Taste Bliss In 5___.jpeg'
  },
  {
    id: 'sig-5',
    name: 'Iced Caramel Macchiato',
    category: 'signature',
    categoryLabel: 'Signature Coffee',
    price: 38000,
    badge: 'Popular',
    desc: 'Susu vanilla dingin berlapis espresso, saus karamel keemasan, serta topping whipped cream dan remah karamel.',
    flavors: ['Golden Caramel', 'Rich Espresso', 'Whipped Cream'],
    image: 'assets/images/Caramel Macchiato Recipe - A Creamy, Caramel Goodness for Your Cozy Coffee Moment!.jpeg'
  },

  // ========================================================================
  // 2. MANUAL BREW & CLASSIC COFFEE
  // ========================================================================
  {
    id: 'brew-1',
    name: 'Kopi Susu Tubruk Salova',
    category: 'manual-brew',
    categoryLabel: 'Manual Brew & Classic',
    price: 28000,
    badge: 'Klasik Nusantara',
    desc: 'Seduhan kopi tubruk Nusantara beraroma pekat dipadukan susu kental manis di dasar gelas untuk rasa autentik yang hangat.',
    flavors: ['Strong Roast', 'Creamy Sweet', 'Authentic'],
    image: 'assets/images/kopi susu tubruk.jpeg'
  },
  {
    id: 'brew-2',
    name: 'Iced Americano Single Origin',
    category: 'manual-brew',
    categoryLabel: 'Manual Brew & Classic',
    price: 29000,
    badge: 'WFC Choice',
    desc: 'Ekstraksi double espresso biji Arabika pilihan disajikan dingin dengan es batu kristal untuk kesegaran dan fokus seharian.',
    flavors: ['Clean Crisp', 'Dark Cocoa', 'Refreshing'],
    image: 'assets/images/Iced Americano iced coffee drink.jpeg'
  },
  {
    id: 'brew-3',
    name: 'Artisan Hot Cappuccino',
    category: 'manual-brew',
    categoryLabel: 'Manual Brew & Classic',
    price: 33000,
    badge: 'Classic Hot',
    desc: 'Keseimbangan sempurna antara espresso pekat, susu panas, dan micro-foam tebal berhias latte art klasik.',
    flavors: ['Balanced Espresso', 'Silky Foam', 'Nutty'],
    image: 'assets/images/Cappuccino.jpeg'
  },
  {
    id: 'brew-4',
    name: 'Classic Iced Caffè Latte',
    category: 'manual-brew',
    categoryLabel: 'Manual Brew & Classic',
    price: 34000,
    badge: 'Smooth Choice',
    desc: 'Susu segar dingin yang lembut berpadu espresso house blend Salova tanpa rasa pahit berlebih.',
    flavors: ['Smooth Milk', 'Mild Espresso', 'Light Caramel'],
    image: 'assets/images/latte 🎀.jpeg'
  },

  // ========================================================================
  // 3. NON-COFFEE & REFRESHER
  // ========================================================================
  {
    id: 'non-1',
    name: 'Iced Taro Velvet Latte',
    category: 'non-coffee',
    categoryLabel: 'Artisan Non-Coffee',
    price: 33000,
    badge: 'Estetik',
    desc: 'Minuman talas ungu creamy berpadu susu dingin dan foam lembut bermotif bunga ungu yang manis dan menenangkan.',
    flavors: ['Creamy Taro', 'Vanilla Milk', 'Soft Foam'],
    image: 'assets/images/download.jpeg'
  },
  {
    id: 'non-2',
    name: 'Korean Strawberry Milk',
    category: 'non-coffee',
    categoryLabel: 'Artisan Non-Coffee',
    price: 35000,
    badge: 'Fresh Berry',
    desc: 'Saus stroberi segar cincang buatan sendiri dipadukan susu murni dingin dan hiasan buah stroberi utuh.',
    flavors: ['Fresh Strawberry', 'Milky', 'Sweet Tangy'],
    image: 'assets/images/Easy Korean Strawberry Milk With Fresh Berry___.jpeg'
  },
  {
    id: 'non-3',
    name: 'Iced Red Velvet Latte',
    category: 'non-coffee',
    categoryLabel: 'Artisan Non-Coffee',
    price: 34000,
    badge: 'Favorit Manis',
    desc: 'Cokelat red velvet kaya rasa berlapis susu segar dingin yang lembut, pas dinikmati sambil bersantai sore.',
    flavors: ['Red Velvet Cocoa', 'Creamy', 'Sweet'],
    image: 'assets/images/Red velvet Drinks.jpeg'
  },
  {
    id: 'non-4',
    name: 'Iced Lychee Mint Tea',
    category: 'non-coffee',
    categoryLabel: 'Botanical Refresher',
    price: 30000,
    badge: 'Segar & Ringan',
    desc: 'Seduhan teh pilihan dingin dengan buah leci utuh manis berair dan daun mint segar penghilang dahaga.',
    flavors: ['Juicy Lychee', 'Fresh Mint', 'Aromatic Tea'],
    image: 'assets/images/Lychee Tea.jpeg'
  },

  // ========================================================================
  // 4. MAIN COURSE & BOWLS
  // ========================================================================
  {
    id: 'food-1',
    name: 'Chicken Katsu Curry Rice',
    category: 'main-course',
    categoryLabel: 'Main Course',
    price: 54000,
    badge: "Chef's Signature",
    desc: 'Dada ayam fillet goreng panko renyah disajikan di atas nasi hangat dengan siraman saus kari Jepang kental, wortel, dan daun bawang.',
    flavors: ['Crispy Katsu', 'Rich Curry', 'Comforting'],
    image: 'assets/images/Hawaii Chicken Katsu Curry.jpeg'
  },
  {
    id: 'food-2',
    name: 'Spaghetti Chicken Aglio Olio',
    category: 'main-course',
    categoryLabel: 'Main Course',
    price: 49000,
    badge: 'Favorit Pengunjung',
    desc: 'Spaghetti al dente ditumis dengan minyak zaitun, bawang putih, potongan ayam panggang berbumbu, tomat ceri manis, cabai kering, dan peterseli.',
    flavors: ['Garlic Herb', 'Savory Chicken', 'Mild Spicy'],
    image: 'assets/images/aglio olio.jpeg'
  },

  // ========================================================================
  // 5. ARTISAN BAKERY, PASTRIES & CAMILAN
  // ========================================================================
  {
    id: 'pastry-1',
    name: 'Pain au Chocolat',
    category: 'pastry',
    categoryLabel: 'Artisan Bakery',
    price: 32000,
    badge: 'Freshly Baked',
    desc: 'Pastry croissant renyah berlapis mentega Prancis dengan isian cokelat hitam lumer di bagian tengah.',
    flavors: ['Flaky Butter', 'Melted Dark Choco', 'Crispy Layers'],
    image: 'assets/images/Buongiorno.jpeg'
  },
  {
    id: 'pastry-2',
    name: 'Garlic Cream Cheese Croissant',
    category: 'pastry',
    categoryLabel: 'Artisan Bakery',
    price: 34000,
    badge: 'Savory Pick',
    desc: 'Croissant panggang keemasan berisi krim keju gurih lembut dengan taburan bumbu rempah oregano dan bawang putih.',
    flavors: ['Savory Cream Cheese', 'Garlic Herbs', 'Flaky Pastry'],
    image: 'assets/images/download (4).jpeg'
  },
  {
    id: 'pastry-3',
    name: 'Cinnamon Morning Bun',
    category: 'pastry',
    categoryLabel: 'Artisan Bakery',
    price: 30000,
    badge: 'Teman Ngopi',
    desc: 'Roti gulung berlapis lembut beraroma gula palem karamel dan kayu manis hangat yang pas disandingkan dengan kopi.',
    flavors: ['Brown Sugar', 'Cinnamon Spice', 'Soft Caramel'],
    image: 'assets/images/download (5).jpeg'
  },
  {
    id: 'snack-1',
    name: 'Salova Mix Platter',
    category: 'pastry',
    categoryLabel: 'Camilan Hutan',
    price: 45000,
    badge: 'Sharing Choice',
    desc: 'Paket camilan lengkap berisi kentang goreng renyah, ayam popcorn krispi, bakso goreng gurih, lengkap dengan saus sambal dan mayones.',
    flavors: ['Crispy Chicken', 'Golden Fries', 'Dual Dip'],
    image: 'assets/images/mix pletter.jpeg'
  },
  {
    id: 'snack-2',
    name: 'Crispy Nugget & Sausage Basket',
    category: 'pastry',
    categoryLabel: 'Camilan Hutan',
    price: 42000,
    badge: 'Favorit Rombongan',
    desc: 'Kombinasi kentang goreng berbumbu parsley, chicken nugget renyah, dan sosis goreng mekar dengan cocolan saus cabai pedas manis.',
    flavors: ['Savory Sausage', 'Crunchy Nugget', 'Chili Dip'],
    image: 'assets/images/%23yummy.jpeg'
  },
  {
    id: 'snack-3',
    name: 'Cireng Bumbu Rujak',
    category: 'pastry',
    categoryLabel: 'Camilan Hutan',
    price: 26000,
    badge: 'Gurih Pedas',
    desc: 'Cireng garing di luar dan kenyal di dalam, disajikan hangat bersama cocolan sambal rujak gula merah pedas manis dengan irisan daun jeruk.',
    flavors: ['Crispy Chewy', 'Palm Sugar Spicy', 'Daun Jeruk'],
    image: 'assets/images/bumbu rujak.jpeg'
  },
  {
    id: 'snack-4',
    name: 'Spiced Herb French Fries',
    category: 'pastry',
    categoryLabel: 'Camilan Hutan',
    price: 28000,
    badge: 'Camilan Santai',
    desc: 'Kentang goreng potongan tebal yang digoreng garing keemasan dengan taburan lada hitam, serpihan cabai, sea salt, dan saus tomat.',
    flavors: ['Crispy Potato', 'Black Pepper', 'Sea Salt'],
    image: 'assets/images/download (6).jpeg'
  }
];

/**
 * Fungsi Pengambilan Menu Aktif:
 * Memprioritaskan data kustom di localStorage jika pengelola telah mengedit lewat 'kelola-menu.html'.
 * Jika belum ada atau versi menu default telah diperbarui, menggunakan data standar di atas.
 */
function getSalovaMenu() {
  try {
    const savedVersion = localStorage.getItem('salova_menu_version');
    const custom = localStorage.getItem('salova_custom_menu');
    if (custom && savedVersion === SALOVA_MENU_VERSION) {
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
    localStorage.setItem('salova_menu_version', SALOVA_MENU_VERSION);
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
  localStorage.removeItem('salova_menu_version');
  return [...SALOVA_DEFAULT_MENU];
}
