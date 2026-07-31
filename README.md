# SIM Katering — Sistem Informasi Manajemen Katering Web Application

Sistem Informasi Manajemen Katering (SIM Katering) adalah aplikasi web modern berbasis **Angular 21+ (Zoneless)**, **TypeScript**, dan **Tailwind CSS 4** yang dirancang untuk mengelola bisnis katering secara *end-to-end*. Aplikasi ini mendukung peran **Pembeli (Customer)** dan **Administrator (Admin)** dengan antarmuka yang bersih, responsif, serta fitur manajemen lengkap.

---

## 🌟 Fitur Utama

### 🛒 Fitur Pembeli (Customer)
- **Katalog Menu Katering**: Filter menu berdasarkan kategori (Prasmanan, Nasi Kotak, Snack Box, Beverage, Paket Wedding) dan pencarian kata kunci.
- **Keranjang Belanja (Shopping Cart)**: Tambah/kurang porsi, catatan kustom per order, hitung otomatis subtotal dan total biaya katering.
- **Checkout & Jadwal Pengiriman**: Pemilihan tanggal & waktu pengiriman, alamat tujuan, dan metode pembayaran.
- **Aktivitas Pesanan Saya**: Melacak status pesanan secara real-time (*Menunggu Pembayaran*, *Menunggu Verifikasi*, *Diproses*, *Selesai*, *Dibatalkan*).
- **Upload Bukti Pembayaran**: Mengunggah foto/bukti transfer bank atau E-Wallet untuk diverifikasi oleh admin.
- **Profil & Pengaturan Akun**: Mengubah data diri, email, telepon, dan alamat default pengiriman.

### 🛡️ Fitur Administrator (Admin)
- **Dashboard Analitik**: Ringkasan total pendapatan, total pesanan, jumlah pelanggan, serta grafik pendapatan bulanan.
- **Master Menu CRUD**: Tambah, edit, hapus, dan atur ketersediaan/stok menu katering beserta foto dan deskripsi.
- **Kategori Menu CRUD**: Kelola daftar kategori katering.
- **Kelola Data User & Pelanggan**:
  - Melihat seluruh daftar pengguna (Admin & Pembeli).
  - Tambah user baru & ubah hak akses (Role: Admin / Pembeli).
  - **Manajemen Password**: Menampilkan password akun dengan fitur *toggle show/hide*, serta opsi untuk meriset/mengedit password user.
  - Detail profil & riwayat transaksi masing-mailng pelanggan.
- **Kelola Pesanan**: Mengubah status pesanan dari *Menunggu Pembayaran* hingga *Selesai*.
- **Verifikasi Pembayaran**: Memeriksa foto bukti transfer pelanggan dan menyetujui/menolak pembayaran.
- **Laporan Keuangan & Penjualan**: Laporan pemasukan bulanan, rekapitulasi status pesanan, dan ekspor data laporan.

---

## 🛠️ Teknologi yang Digunakan

- **Framework**: [Angular 21+](https://angular.dev/) (Zoneless Architecture & Signals)
- **Language**: TypeScript 5.9+
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) dengan PostCSS
- **Iconography**: `@angular/material/icon` (Google Material Symbols)
- **Forms**: Reactive Forms dengan validasi ketat
- **Storage**: Client-side LocalStorage Persistence (Simulasi Database Real-time)

---

## 🔑 Akun Default untuk Pengujian

Aplikasi telah dilengkapi dengan data *seed* awal untuk kemudahan pengujian:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Administrator (Admin)** | `admin@katering.com` | `admin123` |
| **Pembeli (Customer 1)** | `budi@gmail.com` | `budi123` |
| **Pembeli (Customer 2)** | `siti@gmail.com` | `siti123` |
| **Pembeli (Customer 3)** | `hendra@gmail.com` | `hendra123` |

---

## 🚀 Langkah-Langkah Menjalankan di Lokal (Local Setup)

Ikuti langkah-langkah di bawah ini untuk menjalankan project ini di komputer / laptop Anda:

### 1. Prasyarat
Pastikan komputer Anda sudah terinstall:
- **Node.js**: Versi `18.x` atau `20.x` atau lebih baru (Disarankan Node.js LTS).
- **npm**: Versi `9.x` atau lebih baru (Otomatis terinstall saat install Node.js).
- **Git** (Opsional, untuk clone repository).

Cek versi Node.js dan npm di terminal/cmd:
```bash
node -v
npm -v
```

### 2. Download / Clone Repository
Buka terminal / Command Prompt / VS Code Terminal, lalu jalankan:
```bash
git clone <URL_REPOSITORY_ANDA>
cd ai-studio-angular-app
```
*(Atau extract file ZIP jika Anda mendownload dalam bentuk archive ZIP, lalu masuk ke folder project tersebut)*.

### 3. Install Dependencies
Jalankan perintah berikut untuk meng-install semua *package* pustaka yang dibutuhkan:
```bash
npm install
```

### 4. Jalankan Development Server
Setelah proses install selesai, jalankan perintah berikut untuk memulai server lokal:
```bash
npm start
```
atau
```bash
npx ng serve
```

### 5. Buka Aplikasi di Browser
Setelah terminal menunjukkan pesan `Angular Live Development Server is listening on localhost:4200`, buka browser favorit Anda (Chrome/Firefox/Edge) dan akses URL:
```text
http://localhost:4200
```

---

## 📂 Struktur Direktori Project

```text
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/          # Interface & Tipe Data TypeScript (Menu, Order, User, Payment)
│   │   │   ├── services/        # Service State & Persistence (CateringService, AuthService)
│   │   │   └── guards/          # Route Protection (AdminGuard, AuthGuard)
│   │   ├── features/
│   │   │   ├── admin/           # Halaman Admin (Dashboard, Menus, Categories, Customers, Orders, Payments, Reports)
│   │   │   ├── auth/            # Halaman Login & Register
│   │   │   ├── cart/            # Halaman Keranjang Belanja & Checkout
│   │   │   ├── menu/            # Katalog Menu Publik & Detail Menu
│   │   │   ├── orders/          # Halaman Pesanan Saya & Upload Bukti Bayar
│   │   │   └── profile/         # Halaman Profil User
│   │   ├── shared/              # Komponen Reusable (Navbar Floating Pill Icon, Footer, Toast Notification)
│   │   ├── app.routes.ts        # Deklarasi Routing Aplikasi
│   │   └── app.ts               # Root Component
│   ├── main.ts                  # Entry Point Bootstrap Client
│   └── styles.css               # Import Tailwind CSS
├── angular.json                 # Konfigurasi Angular CLI
├── package.json                 # Manifest Dependencies & Scripts
└── README.md                    # Dokumentasi Panduan Project
```

---

## 🛠️ Perintah Utama (Scripts)

| Perintah | Keterangan |
| :--- | :--- |
| `npm start` | Menjalankan server lokal Angular pada port 4200 (`ng serve`) |
| `npm run build` | Melakukan *compile* & *build* produksi ke folder `dist/` |
| `npm run lint` | Menjalankan pemeriksaan *code quality* / ESLint |
| `npm run dev` | Menjalankan server dev dengan konfigurasi kustom (port 3000 / binding 0.0.0.0) |

---

## 📄 Lisensi
Hak Cipta © 2026 **SIM Katering**. Dikembangkan untuk kebutuhan Sistem Informasi Manajemen Katering.
