# 🌲 Salova Forest Cafe — Website Resmi & Sistem Reservasi

> **"Kopi, Alam, & Ketenangan."**  
> Website resmi dan sistem reservasi kontemporer dari nol (*from scratch*) untuk destinasi kuliner alam pegunungan **Salova Forest Cafe** di kawasan Cikole, Lembang, Jawa Barat (1.400 mdpl).

---

## 🎨 1. Konsep Desain & Identitas Brand

- **Konsep Desain**: *Organic Editorial & Nature Sanctuary* (Elegan, Hangat, Bersih, Bernafas).
- **Positioning**: *Nature sanctuary & affordable comfort* — Tempat pelarian sejuk berudara pinus dengan sajian kopi Nusantara berkualitas dan hidangan rumahan hangat berharga terjangkau.
- **Palet Warna Resmi**:
  - **Soft Cream (`#FAF8F5`)**: Warna latar belakang dominan yang menenangkan.
  - **Warm Sand / White Card (`#FFFFFF` & Border `#E8E2D5`)**: Kartu konten berbingkai tipis bersahaja.
  - **Forest Green (`#2D4A3E` / Dark: `#1E3229`)**: Warna primer alam pada header, footer, teks tajuk, dan tombol utama.
  - **Terakota (`#C86D51` / Hover: `#B25B40` / Light: `#F4E8E3`)**: Aksen hangat khas tanah liat untuk tombol CTA dan sorotan penting.
- **Tipografi**:
  - Headings & Logo: `Playfair Display` & `Cormorant Garamond`
  - Body Text: `Inter`
  - Navigasi: Sans-serif dengan *letter-spacing* proporsional.
- **Simbol Logo**: Logo tipografi kapital berkelas dengan lambang vektor ranting pinus & bintang botani khusus (*custom botanical pine crest*, bukan ikon cangkir kopi generik).

---

## 📂 2. Struktur Proyek & Halaman

```text
salova forest cafe/
├── index.html          # Halaman Utama (Homepage Editorial & Representasi Brand)
├── menu.html           # Katalog Menu Lengkap & Floating Order Estimator Drawer
├── kelola-menu.html    # Panel Pengelola Menu Visual (Admin Dashboard Edit Menu)
├── galeri.html         # Galeri Suasana, Modal Lightbox, & Fasilitas Pengunjung
├── reservasi.html      # Sistem Pemilihan Zona Meja, Jadwal, & Tiket Booking
├── review.html         # Statistik Ulasan, Filter Persona, & Form Kirim Review
├── contact.html        # Kontak Resmi, Rute Akses Jalan, Google Maps, & FAQ
│
├── css/
│   ├── style.css       # Design tokens, variabel warna, tipografi, nav, audio, & footer
│   ├── components.css  # Komponen kartu menu, formulir, modal, drawer, lightbox, accordion
│   └── responsive.css  # Breakpoints responsif (Desktop, Laptop, Tablet, Mobile)
│
├── js/
│   ├── main.js         # Navigasi sticky, drawer mobile, synthesizer suara hutan, toast
│   ├── menu-data.js    # Database & konfigurasi menu yang mudah diedit di VS Code
│   ├── menu.js         # Logika filter kategori, pencarian, cart WhatsApp
│   ├── reservation.js  # Validasi form reservasi, pemilih zona, generator tiket modal
│   └── reviews.js      # Kurasi ulasan, filter kategori, interactive rating, localStorage
│
└── README.md           # Dokumentasi lengkap proyek
```

---

## ✨ 3. Fitur Utama & Interaktivitas Tingkat Lanjut

1. **🌿 Synthesizer Suara Alam Hutan (Web Audio API)**
   - Tersedia tombol melayang di pojok kiri bawah *"Suara Alam Hutan"*.
   - Menggunakan sintesis audio prosedural tanpa file audio eksternal untuk menghasilkan semilir angin pegunungan dan lentik nada harmoni yang menenangkan.
2. **🛍️ Keranjang Pesanan & Estimator Tagihan (Menu Page)**
   - Pengunjung dapat memilih aneka kopi dan makanan ke dalam daftar pesanan.
   - Menghitung subtotal dan pajak restoran secara otomatis.
   - Tombol **"Kirim Pesanan ke Barista (WhatsApp)"** langsung memformat daftar pesanan menjadi pesan rapi dan terhubung ke WhatsApp resmi **`+62 821-3264-7158`**.
3. **📅 Sistem Reservasi Multi-Zona Interaktif (Reservation Page)**
   - Pilihan zona meja dengan visual interaktif: *Pine Deck Open Air*, *Glasshouse Sanctuary*, *Gazebo Kayu Privat*, dan *Meja WFC Sunyi*.
   - Counter jumlah tamu dan pemilih sesi waktu kunjungan (Pagi, Siang, Golden Hour, Malam).
   - Menghasilkan **Kode Booking Unik** (misal: `SLV-7842-PIN`) dan otomatis meneruskan rincian reservasi lengkap langsung ke WhatsApp **`+62 821-3264-7158`** (`wa.me/6282132647158`).
4. **📸 Galeri Foto dengan Modal Lightbox (Gallery Page)**
   - Foto bersolusi tinggi dengan kategori filter.
   - Klik pada foto untuk membuka tampilan Lightbox lengkap dengan judul, deskripsi, dan *Tips Spot Foto* terbaik.
   - Panduan suasana berdasarkan waktu (*Pagi berkabut*, *Siang WFC*, *Golden hour*, *Malam api unggun*).
5. **⭐ Ulasan Komunitas & Form Interaktif (Review Page)**
   - Indikator skor 4.9/5 dan diagram batang persentase bintang.
   - Filter ulasan berdasarkan tipe pengunjung (*Pekerja WFC*, *Pasangan*, *Keluarga*, *Pencinta Kopi*).
   - Modal form kirim review dengan bintang interaktif yang langsung tampil dan tersimpan secara lokal (*localStorage*).
   - Tombol tanggapan *"👍 Bermanfaat"* dengan counter dinamis.
6. **📍 Peta Lokasi, Rute Akses, Form Kontak WhatsApp & FAQ (Contact Page)**
   - Embed peta interaktif Cikole Lembang.
   - Estimasi waktu tempuh dari Tol Pasteur dan Punclut.
   - Formulir pesan kontak yang langsung memformat pertanyaan dan membuka WhatsApp **`+62 821-3264-7158`** (`wa.me/6282132647158`).
   - Accordion interaktif untuk pertanyaan umum seputar tiket masuk, hewan peliharaan, cuaca hujan, dan kehalalan menu.

---

## 🚀 4. Cara Menjalankan & Mengembangkan di Visual Studio Code

Website ini dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript murni**, sehingga tidak memerlukan instalasi Node.js, npm, atau build tools tambahan.

### Opsi A — Menggunakan VS Code Live Server (Direkomendasikan):
1. Buka folder `salova forest cafe` di Visual Studio Code:
   ```bash
   code .
   ```
2. Pastikan ekstensi **Live Server** (oleh *Ritwick Dey*) telah terpasang di VS Code.
3. Klik kanan pada file `index.html` lalu pilih **"Open with Live Server"**.
4. Website akan terbuka otomatis di peramban Anda pada alamat `http://127.0.0.1:5500`.

### Opsi B — Membuka Langsung di Browser:
- Cukup klik dua kali (*double click*) pada file `index.html` dari File Explorer Windows.

---

## 🍽️ 5. Cara Mengedit & Mengelola Menu

Tersedia **2 cara praktis** untuk mengedit menu Salova Forest Cafe:

### Cara A — Melalui Panel Visual Dashboard (`kelola-menu.html`):
1. Buka file **`kelola-menu.html`** di peramban Anda (atau klik tautan *"⚙️ Edit / Kelola Menu"* di halaman `menu.html`).
2. **Tambah Menu**: Klik tombol **"+ Tambah Menu Baru"**, isi nama, harga, kategori, foto, dan deskripsi.
3. **Ubah Harga / Deskripsi**: Klik tombol **"✏️ Edit"** pada baris menu yang ingin diubah, sesuaikan harga, lalu klik **"Simpan & Terapkan"**.
4. **Hapus Menu**: Klik tombol **"🗑️ Hapus"** untuk menghilangkan menu dari katalog.
5. **Ekspor Kode Permanen**: Klik tombol **"📋 Salin Kode JS (`menu-data.js`)"** untuk menyalin atau mengunduh kode JavaScript terbaru ke file proyek Anda.

### Cara B — Mengedit Langsung di File Kode (`js/menu-data.js`):
1. Buka file **`js/menu-data.js`** di Visual Studio Code.
2. Temukan array `SALOVA_DEFAULT_MENU`.
3. Anda dapat langsung mengedit nilai `name`, `price`, `badge`, `desc`, atau `image`.
4. Untuk menambah menu baru, cukup salin format berikut dan tempelkan ke dalam array:
   ```javascript
   {
     id: 'sig-5',
     name: 'Kopi Susu Pinus Aren',
     category: 'signature',
     categoryLabel: 'Signature Coffee',
     price: 38000,
     badge: 'Baru',
     desc: 'Espresso Arabika Puntang dengan susu murni dan aroma daun pinus pegunungan.',
     flavors: ['Gula Aren', 'Pine Herbal', 'Creamy'],
     image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
   },
   ```

---

## 📱 6. Standar Responsivitas & Aksesibilitas
- Sepenuhnya responsif untuk smartphone (Android & iPhone), tablet (iPad), laptop, dan layar monitor desktop lebar.
- Menggunakan tipografi modular dengan fungsi CSS `clamp()`.
- Semantic HTML5 lengkap (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`, `<dialog>/role`).
- Ramah aksesibilitas (dukungan ARIA labels, kontras warna yang nyaman di mata, dan navigasi keyboard).

---

&copy; 2026 Salova Forest Cafe. Crafted with serenity and passion.
