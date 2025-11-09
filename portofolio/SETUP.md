# 🚀 Panduan Setup Website Portfolio

## 📋 Checklist Sebelum Deploy

### 1. Update Informasi Kontak

#### WhatsApp Number
- Buka file: `assets/js/main.js`
- Cari baris: `const WHATSAPP_NUMBER = '628XXXXXXXXXX';`
- Ganti dengan nomor WhatsApp Anda (format: 628XXXXXXXXXX)
- Contoh: `const WHATSAPP_NUMBER = '6281234567890';`

#### Instagram Handle
- Buka file: `index.html`
- Cari: `https://instagram.com/bayutirta`
- Ganti dengan username Instagram Anda
- Update juga di structured data (JSON-LD) di bagian `<head>`

#### Email (Opsional)
- Buka file: `index.html`
- Cari: `"email": "contact@bayutirta.dev"`
- Ganti dengan email Anda

### 2. Tambahkan Gambar

Pastikan semua gambar sudah ada di folder `assets/images/`:

- ✅ `bayu-duduk.jpg` - Foto untuk hero section (recommended: 1920x1080px)
- ✅ `bayu-closeup.jpg` - Foto untuk about section (recommended: 800x800px)
- ✅ `sertifikat1.jpg` - Sertifikat Web Development
- ✅ `sertifikat2.jpg` - Sertifikat UI/UX Design
- ✅ `sertifikat3.jpg` - Sertifikat Responsive Web Design
- ✅ `favicon.ico` - Icon website (32x32px atau 16x16px)

**Tips:** Optimalkan gambar dengan ukuran file kecil untuk loading cepat.

### 3. Update Portfolio Projects

- Buka file: `index.html`
- Cari section `#portfolio`
- Update link project sesuai dengan website/proyek Anda
- Update deskripsi project jika perlu

### 4. Update Domain

- Buka file: `sitemap.xml`
- Pastikan semua URL menggunakan domain `bayutirta.dev`
- Buka file: `index.html`
- Update meta tags Open Graph dan Twitter Card dengan domain yang benar
- Update structured data (JSON-LD) dengan domain yang benar

### 5. Update Testimonials (Opsional)

- Buka file: `index.html`
- Cari section `#testimonials`
- Update testimoni dengan testimoni asli dari client

### 6. Update Certificates

- Tambahkan gambar sertifikat sesuai yang Anda miliki
- Update nama sertifikat di HTML jika berbeda

## 🔧 Konfigurasi SEO

### Google Search Console
1. Daftarkan website di [Google Search Console](https://search.google.com/search-console)
2. Submit sitemap: `https://bayutirta.dev/sitemap.xml`
3. Verifikasi ownership website

### Google Analytics (Opsional)
1. Buat Google Analytics account
2. Tambahkan tracking code sebelum `</head>` di `index.html`

## 🚀 Deploy

### Menggunakan cPanel/File Manager
1. Login ke cPanel
2. Buka File Manager
3. Upload semua file ke folder `public_html` atau `www`
4. Pastikan struktur folder tetap sama

### Menggunakan FTP
1. Gunakan FTP client (FileZilla, WinSCP, dll)
2. Connect ke server
3. Upload semua file ke root directory
4. Pastikan struktur folder tetap sama

### Menggunakan Git (Jika menggunakan hosting dengan Git)
1. Initialize git repository
2. Add remote repository
3. Push ke server

## ✅ Testing

Setelah deploy, test:
- ✅ Website bisa diakses
- ✅ Semua gambar muncul
- ✅ Form contact berfungsi (membuka WhatsApp)
- ✅ Link WhatsApp dan Instagram berfungsi
- ✅ Website responsive di mobile
- ✅ Animasi AOS.js berfungsi
- ✅ Smooth scroll berfungsi

## 🔍 SEO Checklist

- ✅ Meta tags lengkap
- ✅ Structured data (JSON-LD)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Alt text pada gambar
- ✅ Mobile-friendly
- ✅ Fast loading
- ✅ Submit ke Google Search Console

## 📱 Social Media

Pastikan untuk:
- Share website di Instagram dengan caption menarik
- Update bio Instagram dengan link website
- Share di WhatsApp status
- Update LinkedIn profile dengan link website

## 🎨 Customization

### Mengubah Warna
- Buka file: `assets/css/style.css`
- Cari bagian `:root` di awal file
- Ubah variabel warna sesuai keinginan

### Mengubah Font
- Buka file: `assets/css/style.css`
- Cari: `font-family: 'Segoe UI', ...`
- Ganti dengan font yang diinginkan

### Mengubah Animasi
- Buka file: `assets/js/main.js`
- Cari: `AOS.init({...})`
- Ubah durasi, offset, atau easing sesuai keinginan

## 🆘 Troubleshooting

### Gambar tidak muncul
- Pastikan path gambar benar
- Pastikan nama file case-sensitive sesuai
- Check permission file

### WhatsApp tidak terbuka
- Pastikan nomor WhatsApp sudah diupdate di `main.js`
- Pastikan format nomor benar (628XXXXXXXXXX)

### Animasi tidak bekerja
- Pastikan AOS.js CDN ter-load
- Check console browser untuk error
- Pastikan internet connection stabil (karena menggunakan CDN)

### Website tidak responsive
- Pastikan Bootstrap 5 CDN ter-load
- Check viewport meta tag di `<head>`
- Test di berbagai device

## 📞 Support

Jika ada pertanyaan atau masalah:
- Email: contact@bayutirta.dev
- WhatsApp: 628XXXXXXXXXX
- Instagram: @bayutirta

---

**Selamat! Website portfolio Anda sudah siap! 🎉**

