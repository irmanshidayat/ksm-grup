# 🚀 Quick Start - KSM Grup Login & Register System

## ⚡ Langkah Cepat untuk Menjalankan Aplikasi

### 1. Install Dependencies
```bash
# Install semua dependencies sekaligus
npm run install:all
```

### 2. Setup Environment
```bash
# Admin Portal
cd apps/admin-portal
cp env.example .env

# Employee Portal  
cd ../employee-portal
cp env.example .env
```

### 3. Jalankan Aplikasi

#### Opsi A: Jalankan Kedua Portal Sekaligus
```bash
# Dari root folder frontend
npm run dev:all
```

#### Opsi B: Jalankan Satu Portal
```bash
# Admin Portal saja
npm run dev:admin

# Employee Portal saja  
npm run dev:employee
```

### 4. Akses Aplikasi

- **Admin Portal**: http://localhost:3000
- **Employee Portal**: http://localhost:3001

## 🎯 Fitur yang Tersedia

### Admin Portal (http://localhost:3000)
- ✅ **Register Super Admin** - `/register`
- ✅ **Login Admin** - `/login` 
- ✅ **Dashboard** - `/dashboard`

### Employee Portal (http://localhost:3001)
- ✅ **Login Employee** - `/login`
- ✅ **Dashboard** - `/dashboard`

## 🔧 Troubleshooting

### Port Sudah Digunakan
```bash
# Cek port
netstat -ano | findstr :3000
netstat -ano | findstr :3001

# Kill process
taskkill /PID <process_id> /F
```

### Dependencies Error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

**Status**: ✅ Ready to Use
**Last Updated**: December 2024
