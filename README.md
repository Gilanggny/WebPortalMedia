# Portal Sejarah Indonesia

Portal media online untuk berita dan artikel sejarah Indonesia yang dibangun dengan Next.js dan Tailwind CSS.

## 🚀 Fitur

- **Homepage Responsif**: Tampilan beranda dengan artikel utama dan daftar artikel terbaru
- **Detail Artikel**: Halaman detail artikel dengan konten lengkap dan artikel terkait
- **Kategori**: Halaman kategori untuk mengelompokkan artikel berdasarkan topik
- **Panel Admin Lengkap**: 
  - Dashboard dengan statistik
  - Buat artikel baru dengan form lengkap
  - Edit artikel existing
  - Kelola kategori dengan warna custom
- **Desain Responsif**: Optimized untuk desktop dan mobile
- **Modern UI**: Menggunakan Tailwind CSS untuk desain yang clean dan modern
- **404 Page**: Halaman error yang user-friendly

## 🛠️ Teknologi

- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type safety dan better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Heroicons** - Beautiful SVG icons
- **Responsive Design** - Mobile-first approach

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── admin/              # Panel admin
│   ├── artikel/[id]/       # Halaman detail artikel
│   ├── kategori/[slug]/    # Halaman kategori
│   ├── tentang/            # Halaman tentang
│   ├── layout.tsx          # Layout utama
│   └── page.tsx            # Homepage
├── components/
│   ├── Header.tsx         # Komponen header
│   └── Footer.tsx          # Komponen footer
└── globals.css             # Global styles
```

## 🚀 Cara Menjalankan

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan development server:**
   ```bash
   npm run dev
   ```

3. **Buka browser:**
   ```
   http://localhost:3000
   ```

## 📱 Halaman yang Tersedia

- **/** - Homepage dengan daftar artikel
- **/artikel/[id]** - Detail artikel
- **/kategori/[slug]** - Halaman kategori
- **/admin** - Dashboard admin
- **/admin/buat-artikel** - Form untuk membuat artikel baru
- **/admin/edit-artikel/[id]** - Form untuk edit artikel
- **/admin/kategori** - Kelola kategori artikel
- **/tentang** - Halaman tentang portal

## 🎨 Fitur Desain

- **Color Scheme**: Menggunakan warna amber/gold untuk tema sejarah
- **Typography**: Font Inter untuk readability yang baik
- **Layout**: Grid system yang responsive
- **Components**: Reusable components dengan Tailwind CSS
- **Icons**: Heroicons untuk konsistensi visual

## 📝 Panel Admin

Panel admin menyediakan:
- **Dashboard**: Statistik artikel, views, dan performa
- **Buat Artikel**: Form lengkap untuk menulis artikel baru dengan preview
- **Edit Artikel**: Form untuk mengedit artikel existing
- **Kelola Kategori**: Tambah, edit, hapus kategori dengan warna custom
- **Tabel Artikel**: Kelola artikel dengan aksi view, edit, delete

## 🔧 Development

### Menambah Artikel Baru
1. Buka `/admin`
2. Klik "Artikel Baru"
3. Isi form dengan data artikel
4. Simpan artikel

### Menambah Kategori Baru
Edit file `src/app/page.tsx` dan tambahkan kategori baru di array `categories`.

## 📦 Build untuk Production

```bash
npm run build
npm start
```

## 🤝 Kontribusi

1. Fork repository
2. Buat feature branch
3. Commit perubahan
4. Push ke branch
5. Buat Pull Request

## 📄 Lisensi

MIT License - lihat file LICENSE untuk detail.

---

**Portal Sejarah Indonesia** - Mengungkap Masa Lalu, Membangun Masa Depan