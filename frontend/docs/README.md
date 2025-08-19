# KSM Grup Frontend - Login & Register System

Sistem autentikasi yang sudah berfungsi untuk Admin Portal dan Employee Portal dengan halaman login dan register yang dapat digunakan.

## 🚀 Fitur yang Sudah Dibuat

### ✅ Admin Portal (Port 3000)
- **Halaman Login** - Form login dengan validasi email dan password
- **Halaman Register** - Form registrasi Super Admin dengan validasi lengkap
- **Dashboard** - Halaman dashboard sederhana dengan statistik
- **Protected Routes** - Sistem keamanan rute berdasarkan level akses
- **Responsive Design** - Tampilan yang responsif untuk semua ukuran layar

### ✅ Employee Portal (Port 3001)
- **Halaman Login** - Form login untuk karyawan
- **Dashboard** - Halaman dashboard karyawan dengan statistik personal
- **Protected Routes** - Sistem keamanan rute untuk karyawan
- **Responsive Design** - Tampilan yang responsif

### ✅ Shared Components
- **useAuth Hook** - Hook autentikasi yang dapat digunakan di kedua portal
- **Form Validation** - Validasi form menggunakan Yup dan React Hook Form
- **Toast Notifications** - Sistem notifikasi yang user-friendly
- **Loading States** - Indikator loading saat proses autentikasi

## 🛠️ Teknologi yang Digunakan

- **React 18** - Framework utama
- **TypeScript** - Type safety
- **Vite** - Build tool yang cepat
- **Tailwind CSS** - Styling framework
- **React Router** - Routing
- **React Hook Form** - Form management
- **Yup** - Form validation
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

## 📦 Instalasi dan Setup

### 1. Install Dependencies

```bash
# Install dependencies untuk admin portal
cd frontend/apps/admin-portal
npm install

# Install dependencies untuk employee portal
cd ../employee-portal
npm install
```

### 2. Setup Environment Variables

#### Admin Portal
```bash
cd frontend/apps/admin-portal
cp env.example .env
```

Edit file `.env`:
```env
VITE_API_URL=http://localhost:8000/api
VITE_ADMIN_API_URL=http://localhost:8000/api/admin
VITE_EMPLOYEE_API_URL=http://localhost:8000/api/employee
VITE_APP_NAME=KSM Grup Admin Portal
VITE_APP_VERSION=1.0.0
```

#### Employee Portal
```bash
cd frontend/apps/employee-portal
cp env.example .env
```

Edit file `.env`:
```env
VITE_API_URL=http://localhost:8000/api
VITE_ADMIN_API_URL=http://localhost:8000/api/admin
VITE_EMPLOYEE_API_URL=http://localhost:8000/api/employee
VITE_APP_NAME=KSM Grup Employee Portal
VITE_APP_VERSION=1.0.0
```

### 3. Menjalankan Aplikasi

#### Admin Portal
```bash
cd frontend/apps/admin-portal
npm run dev
```
Admin Portal akan berjalan di: http://localhost:3000

#### Employee Portal
```bash
cd frontend/apps/employee-portal
npm run dev
```
Employee Portal akan berjalan di: http://localhost:3001

## 🎯 Cara Penggunaan

### Admin Portal (http://localhost:3000)

1. **Register Super Admin**
   - Buka http://localhost:3000/register
   - Isi form registrasi dengan data lengkap
   - Klik "Daftar" untuk membuat akun Super Admin

2. **Login Admin**
   - Buka http://localhost:3000/login
   - Masukkan email dan password yang sudah didaftarkan
   - Klik "Masuk" untuk login

3. **Dashboard**
   - Setelah login berhasil, akan diarahkan ke dashboard
   - Dashboard menampilkan statistik dan quick actions
   - Klik "Logout" untuk keluar

### Employee Portal (http://localhost:3001)

1. **Login Employee**
   - Buka http://localhost:3001/login
   - Masukkan email dan password karyawan
   - Klik "Masuk" untuk login

2. **Dashboard**
   - Setelah login berhasil, akan diarahkan ke dashboard
   - Dashboard menampilkan statistik personal karyawan
   - Klik "Logout" untuk keluar

## 🔐 Sistem Keamanan

### Role-Based Access Control
- **Super Admin (Level 100)** - Akses penuh ke semua fitur
- **Admin (Level 50-99)** - Akses ke admin portal
- **Manager (Level 20-49)** - Akses terbatas
- **Employee (Level 1-19)** - Akses ke employee portal

### Form Validation
- **Email** - Validasi format email
- **Password** - Minimal 6 karakter (login), 8 karakter (register)
- **Password Register** - Harus mengandung huruf besar, kecil, dan angka
- **Phone** - Validasi format nomor telepon
- **Required Fields** - Semua field wajib diisi

### Error Handling
- **Network Errors** - Menampilkan pesan error yang user-friendly
- **Validation Errors** - Pesan error spesifik untuk setiap field
- **Authentication Errors** - Redirect otomatis jika tidak terautentikasi

## 🎨 Design System

### Color Palette
- **Primary (Admin)** - Blue to Purple gradient
- **Primary (Employee)** - Green to Blue gradient
- **Success** - Green
- **Warning** - Orange
- **Danger** - Red
- **Info** - Blue

### Components
- **Cards** - Elevated dengan shadow dan border radius
- **Buttons** - Gradient backgrounds dengan hover effects
- **Forms** - Clean inputs dengan validation states
- **Loading** - Spinner animations

## 📱 Responsive Design

Aplikasi sudah dioptimalkan untuk:
- **Desktop** - Layout penuh dengan sidebar
- **Tablet** - Layout menyesuaikan ukuran layar
- **Mobile** - Layout stack dengan navigasi yang mudah digunakan

## 🔧 Development

### Struktur Folder
```
frontend/
├── apps/
│   ├── admin-portal/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── store/
│   │   │   └── ...
│   │   └── ...
│   └── employee-portal/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── store/
│       │   └── ...
│       └── ...
└── shared/
    ├── components/
    ├── hooks/
    ├── store/
    └── ...
```

### Scripts yang Tersedia
```bash
# Development
npm run dev

# Build untuk production
npm run build

# Preview build
npm run preview
```

## 🚨 Troubleshooting

### Masalah Umum

1. **Port sudah digunakan**
   ```bash
   # Cek port yang digunakan
   netstat -ano | findstr :3000
   netstat -ano | findstr :3001
   
   # Kill process jika perlu
   taskkill /PID <process_id> /F
   ```

2. **Dependencies tidak terinstall**
   ```bash
   # Hapus node_modules dan reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Environment variables tidak terbaca**
   - Pastikan file `.env` ada di root folder aplikasi
   - Restart development server setelah mengubah `.env`

## 📞 Support

Jika ada masalah atau pertanyaan, silakan hubungi tim development KSM Grup.

---

**Status**: ✅ Ready to Use
**Last Updated**: December 2024
