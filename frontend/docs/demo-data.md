# 📋 Demo Data untuk Testing

## 🔐 Data Login untuk Testing

### Admin Portal (http://localhost:3000)

#### Super Admin (Level 100)
```json
{
  "email": "superadmin@ksmgrup.com",
  "password": "SuperAdmin123!",
  "first_name": "Super",
  "last_name": "Admin",
  "phone": "08123456789",
  "organization_name": "KSM Grup"
}
```

#### Admin (Level 50)
```json
{
  "email": "admin@ksmgrup.com", 
  "password": "Admin123!",
  "first_name": "Admin",
  "last_name": "User",
  "phone": "08123456788",
  "organization_name": "KSM Grup"
}
```

### Employee Portal (http://localhost:3001)

#### Manager (Level 30)
```json
{
  "email": "manager@ksmgrup.com",
  "password": "Manager123!",
  "first_name": "Manager",
  "last_name": "User",
  "phone": "08123456787"
}
```

#### Employee (Level 10)
```json
{
  "email": "employee@ksmgrup.com",
  "password": "Employee123!",
  "first_name": "Employee",
  "last_name": "User", 
  "phone": "08123456786"
}
```

## 🧪 Testing Scenarios

### 1. Register Super Admin
1. Buka http://localhost:3000/register
2. Isi form dengan data Super Admin di atas
3. Klik "Daftar"
4. Verifikasi redirect ke login page

### 2. Login Admin Portal
1. Buka http://localhost:3000/login
2. Masukkan email dan password Super Admin
3. Klik "Masuk"
4. Verifikasi redirect ke dashboard

### 3. Login Employee Portal
1. Buka http://localhost:3001/login
2. Masukkan email dan password Employee
3. Klik "Masuk"
4. Verifikasi redirect ke dashboard

### 4. Test Form Validation
1. Coba submit form kosong
2. Coba email tidak valid
3. Coba password terlalu pendek
4. Verifikasi pesan error muncul

### 5. Test Protected Routes
1. Coba akses dashboard tanpa login
2. Verifikasi redirect ke login page
3. Login dengan role yang salah
4. Verifikasi error message

## 🔍 Expected Behaviors

### Form Validation
- ✅ Email harus valid format
- ✅ Password minimal 6 karakter (login)
- ✅ Password minimal 8 karakter (register)
- ✅ Password register harus ada huruf besar, kecil, angka
- ✅ Semua field required

### Authentication
- ✅ Login berhasil → redirect ke dashboard
- ✅ Login gagal → tampilkan error message
- ✅ Register berhasil → redirect ke login
- ✅ Register gagal → tampilkan error message

### Authorization
- ✅ Admin portal hanya untuk level 50+
- ✅ Employee portal untuk semua level
- ✅ Unauthorized access → redirect ke login

### UI/UX
- ✅ Loading state saat submit
- ✅ Toast notifications
- ✅ Responsive design
- ✅ Error handling yang user-friendly

## 🐛 Common Issues & Solutions

### 1. CORS Error
```bash
# Pastikan backend berjalan di port 8000
# Dan CORS sudah dikonfigurasi
```

### 2. API Connection Error
```bash
# Cek environment variables
# Pastikan VITE_API_URL benar
```

### 3. Styling Issues
```bash
# Pastikan Tailwind CSS terinstall
npm install tailwindcss autoprefixer postcss
```

### 4. TypeScript Errors
```bash
# Restart TypeScript server
# Atau restart VS Code
```

---

**Note**: Data di atas hanya untuk testing. Untuk production, gunakan data yang aman dan sesuai kebijakan keamanan perusahaan.
