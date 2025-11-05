# 🔍 Sertif-Kilat - Verifikasi Produk UMKM

Platform web untuk verifikasi produk UMKM (Usaha Mikro, Kecil, dan Menengah) yang memungkinkan konsumen untuk memverifikasi keaslian dan status sertifikasi produk lokal secara cepat dan mudah.

## 📋 Daftar Isi

- [Deskripsi Proyek](#deskripsi-proyek)
- [Fitur Utama](#fitur-utama)
- [Struktur Proyek](#struktur-proyek)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Cara Menggunakan](#cara-menggunakan)
- [Akun Dummy untuk Testing](#akun-dummy-untuk-testing)
- [Penjelasan Kode](#penjelasan-kode)
- [Tampilan & UI](#tampilan--ui)

---

## 📖 Deskripsi Proyek

**Sertif-Kilat** adalah aplikasi web yang dirancang untuk membantu konsumen memverifikasi produk UMKM lokal dengan mudah. Platform ini memungkinkan pengguna untuk:

- Memverifikasi status sertifikasi produk (BPOM, Halal MUI, SNI)
- Melihat informasi lengkap tentang produk
- Memeriksa tanggal kadaluarsa produk
- Melihat rating kualitas produk (Higienitas, Kualitas Bahan, Kepercayaan Konsumen)

Aplikasi ini menggunakan autentikasi sederhana untuk membatasi akses ke fitur verifikasi, sehingga hanya pengguna terdaftar yang dapat menggunakannya.

---

## ✨ Fitur Utama

### 1. **Sistem Autentikasi**
- Login dan Register pengguna
- Session management menggunakan `sessionStorage`
- Proteksi akses ke fitur verifikasi
- Logout dengan konfirmasi

### 2. **Verifikasi Produk**
- Pencarian produk berdasarkan nomor registrasi
- Tampilan detail produk lengkap:
  - Nama produk
  - Produsen
  - Tanggal kadaluarsa
  - Status verifikasi (Terverifikasi/Kedaluwarsa)
  - Daftar sertifikasi (BPOM, Halal MUI, SNI)
- Visualisasi rating kualitas dengan progress bar animasi

### 3. **UI/UX Modern**
- Design responsif (mobile-friendly)
- Smooth scrolling navigation
- Modal untuk login/register
- Animasi transisi yang halus
- Gradient background yang menarik

### 4. **Navigasi Interaktif**
- Sticky navbar dengan gradient background
- Active section highlighting saat scroll
- Mobile menu toggle
- Smooth scroll ke section tertentu

---

## 📁 Struktur Proyek

```
UTS/
│
├── index.html          # File HTML utama (struktur halaman)
├── css/
│   └── styles.css      # File CSS untuk styling
├── js/
│   ├── data.js         # Database simulasi (produk & user)
│   ├── main.js         # Logika utama aplikasi
│   └── utils.js        # Fungsi-fungsi utility
└── README.md           # Dokumentasi proyek (file ini)
```

### Penjelasan File:

#### `index.html`
File HTML utama yang berisi struktur seluruh halaman web, termasuk:
- Navbar dengan menu navigasi
- Modal untuk login/register
- Hero section (beranda)
- Section verifikasi produk (protected)
- Section tentang
- Section kontak
- Footer

#### `css/styles.css`
File stylesheet yang mengatur tampilan visual aplikasi:
- Reset & general styles
- Navbar styling dengan gradient
- Modal styling dengan animasi
- Hero section dengan gradient background
- Verification section dengan overlay untuk proteksi
- Result card dengan progress bars
- Responsive design untuk mobile
- Animasi dan transisi

#### `js/data.js`
Database simulasi yang menyimpan:
- **`productDatabase`**: Data produk dengan nomor registrasi sebagai key
  - Setiap produk memiliki: nama, produsen, tanggal kadaluarsa, status, sertifikasi, dan ratings
- **`usersDatabase`**: Data user untuk autentikasi
- **`currentUser`**: Variabel global untuk menyimpan user yang sedang login

#### `js/main.js`
File JavaScript utama yang mengatur:
- **Session Management**: Cek status login, update UI berdasarkan login state
- **Modal Logic**: Membuka/menutup modal login, toggle antara form login dan register
- **Form Handlers**: 
  - Login handler
  - Register handler
  - Verification form handler
  - Contact form handler
- **Navigation**: Smooth scroll, active section highlighting, mobile menu
- **Event Listeners Setup**: Inisialisasi semua event listener saat DOM loaded

#### `js/utils.js`
File utility yang berisi fungsi-fungsi helper:
- **`formatDate()`**: Format tanggal ke format Indonesia
- **`animateValue()`**: Animasi angka untuk score percentage
- **`updateQualityBar()`**: Update progress bar dengan animasi
- **`displayResult()`**: Menampilkan hasil verifikasi ke DOM

---

## 🛠 Teknologi yang Digunakan

- **HTML5**: Struktur halaman web
- **CSS3**: Styling dengan gradient, flexbox, grid, animations
- **JavaScript (Vanilla)**: 
  - DOM manipulation
  - Event handling
  - Session storage untuk state management
  - Animasi dengan `requestAnimationFrame`

### Dependencies:
- Tidak ada framework atau library eksternal
- Pure vanilla JavaScript, HTML, dan CSS
- Menggunakan browser's native APIs

---

## 🚀 Cara Menggunakan

### 1. Menjalankan Aplikasi

1. Buka file `index.html` di browser web modern (Chrome, Firefox, Edge, Safari)
2. Atau gunakan web server lokal (misalnya Live Server di VS Code)

### 2. Cara Menggunakan Fitur

#### **Login/Register:**
1. Klik tombol "Masuk" di navbar
2. Masukkan email dan password (lihat [Akun Dummy](#akun-dummy-untuk-testing))
3. Atau klik "Daftar sekarang" untuk membuat akun baru

#### **Verifikasi Produk:**
1. Pastikan sudah login
2. Scroll ke section "Verifikasi" atau klik menu "Verifikasi"
3. Masukkan nomor registrasi produk (contoh: `BPOM-12345`)
4. Klik "Verifikasi Sekarang"
5. Lihat hasil verifikasi dengan detail lengkap dan rating kualitas

#### **Navigasi:**
- Gunakan menu navbar untuk navigasi antar section
- Scroll otomatis akan highlight section yang aktif
- Mobile menu akan muncul di layar kecil

---

## 🔑 Akun Dummy untuk Testing

### Akun yang Sudah Tersedia:
```
Email: user@test.com
Password: 123456
```

### Nomor Registrasi Produk untuk Testing:
- **`BPOM-12345`** - Keripik Singkong Original (Terverifikasi)
- **`HALAL-67890`** - Sambal Khas Nusantara (Terverifikasi)
- **`BPOM-99999`** - Kue Tradisional Kering (Kedaluwarsa)
- **`HALAL-11111`** - Dodol Durian Premium (Terverifikasi)

---

## 💻 Penjelasan Kode

### Flow Aplikasi:

1. **Page Load** → `checkLoginStatus()` mengecek apakah user sudah login
2. **Jika Belum Login** → Overlay ditampilkan, fitur verifikasi diblur
3. **Jika Sudah Login** → Overlay disembunyikan, fitur verifikasi dapat diakses
4. **User Login** → Data disimpan di `sessionStorage`, UI diupdate
5. **Verifikasi Produk** → Cek `productDatabase` berdasarkan nomor registrasi
6. **Tampilkan Hasil** → Panggil `displayResult()` dari `utils.js`

### Fungsi-Fungsi Penting:

#### **Session Management (`main.js`)**
```javascript
checkLoginStatus()          // Cek status login saat page load
updateUIForLoggedInUser()   // Update UI untuk user yang sudah login
updateUIForLoggedOutUser()  // Update UI untuk user yang belum login
handleLogout()              // Handler untuk logout
```

#### **Modal Logic (`main.js`)**
```javascript
openLoginModal()            // Buka modal login
closeLoginModal()           // Tutup modal
showLoginFormInModal()      // Tampilkan form login
showRegisterFormInModal()   // Tampilkan form register
```

#### **Form Handlers (`main.js`)**
```javascript
handleLoginSubmit()         // Proses login
handleRegisterSubmit()      // Proses register
handleVerificationSubmit()  // Proses verifikasi produk
handleContactSubmit()       // Proses form kontak
```

#### **Utility Functions (`utils.js`)**
```javascript
formatDate()               // Format tanggal ke Indonesia
animateValue()             // Animasi angka
updateQualityBar()        // Update progress bar dengan animasi
displayResult()           // Tampilkan hasil verifikasi
```

### Database Simulasi (`data.js`):

#### **Struktur Data Produk:**
```javascript
{
  'BPOM-12345': {
    name: 'Nama Produk',
    producer: 'Nama Produsen',
    expiryDate: '2026-12-31',
    status: 'verified' | 'expired',
    certifications: ['BPOM', 'Halal MUI', 'SNI'],
    ratings: {
      hygiene: 95,  // 0-100
      quality: 92,  // 0-100
      trust: 98    // 0-100
    }
  }
}
```

#### **Struktur Data User:**
```javascript
{
  'user@test.com': {
    name: 'Nama User',
    email: 'user@test.com',
    password: '123456'
  }
}
```

---

## 🎨 Tampilan & UI

### Warna Utama:
- **Primary Gradient**: `#667eea` → `#764ba2` (Ungu)
- **Success**: `#10b981` (Hijau untuk status verified)
- **Danger**: `#ef4444` (Merah untuk status expired)
- **Background**: `#f8f9fa` (Abu-abu terang)

### Komponen UI:
- **Navbar**: Sticky dengan gradient background
- **Modal**: Centered dengan animasi slide-up
- **Cards**: Shadow dengan border radius
- **Progress Bars**: Gradient dengan animasi
- **Buttons**: Gradient dengan hover effect

### Responsive Breakpoints:
- **Desktop**: > 768px (default)
- **Tablet**: ≤ 768px
- **Mobile**: ≤ 480px

---

## 📝 Catatan Penting

1. **Database Simulasi**: Data produk dan user disimpan di `data.js` sebagai objek JavaScript. Ini adalah simulasi dan tidak menggunakan database real.

2. **Session Storage**: User session disimpan di `sessionStorage` browser, sehingga akan hilang saat tab ditutup.

3. **No Backend**: Aplikasi ini adalah frontend-only, tidak ada backend server atau API.

4. **Security**: Password disimpan sebagai plain text (hanya untuk demo). Untuk production, password harus di-hash.

5. **Validasi**: Form validation masih sederhana. Untuk production, perlu validasi yang lebih ketat.

---

## 🚧 Kemungkinan Pengembangan Selanjutnya

- [ ] Integrasi dengan database real (MySQL, PostgreSQL, atau MongoDB)
- [ ] Backend API untuk autentikasi dan data produk
- [ ] Password hashing dengan bcrypt
- [ ] QR Code scanner untuk verifikasi produk
- [ ] Export hasil verifikasi ke PDF
- [ ] Dashboard admin untuk mengelola produk
- [ ] Notifikasi email untuk produk yang akan kadaluarsa
- [ ] Integrasi dengan API BPOM dan MUI resmi

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan edukasi dan UTS (Ujian Tengah Semester).

---

## 👥 Kontributor

Dibuat sebagai bagian dari tugas UTS mata kuliah Pemrograman Web.

---

## 📞 Kontak & Support

Jika ada pertanyaan atau masalah, silakan hubungi:
- Email: info@sertifkilat.id
- Telepon: (021) 1234-5678

---

**Selamat menggunakan Sertif-Kilat! 🔍✨**

