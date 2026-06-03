# 🌸 JakSky App

Platform konten premium dengan sistem role: Owner · Admin · Moderator · User VIP · User Gratis.

---

## 🗂️ Struktur Halaman

| Role | Halaman | Fitur |
|------|---------|-------|
| User / VIP | `UserPage` | Grid thumbnail, search, tab filter, klik konten, rating, like, dislike, komentar, download |
| Admin | `AdminPage` | Upload konten (thumbnail + video), VIP toggle, expired, hapus konten |
| Moderator | `ModeratorPage` | Balas & hapus komentar dari semua konten |
| Owner | `OwnerPage` | Buat akun staff, active/pending/kick/hapus |

---

## 🔑 Akun Test

| Username | Key 1 | Key 2 | Role |
|----------|-------|-------|------|
| owner | ownerkey1 | ownerkey2 | Owner |
| admin1 | adminkey1 | adminkey2 | Admin |
| mod1 | modkey1 | modkey2 | Moderator |

**User VIP key:** `VIPKEY-2024` atau `PREMIUM-XYZ` atau `VIP-001`

---

## 🚀 Deploy via Termux ke Vercel

### 1. Install dependensi di Termux
```bash
pkg update && pkg upgrade
pkg install nodejs git
```

### 2. Clone / buat folder project
```bash
cd ~
# Kalau sudah ada foldernya:
cd jaksky-app

# Install paket
npm install
```

### 3. Test lokal
```bash
npm run dev
# Buka browser: http://localhost:5173
```

### 4. Push ke GitHub
```bash
git init
git add .
git commit -m "first commit"
git branch -M main

# Ganti dengan repo kamu:
git remote add origin https://github.com/USERNAME/jaksky-app.git
git push -u origin main
```

### 5. Deploy ke Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

Atau connect repo GitHub ke [vercel.com](https://vercel.com) → Import Project → otomatis deploy!

---

## ⚠️ Catatan
- Data saat ini disimpan di memori (hilang saat refresh). Untuk produksi, hubungkan ke database (Supabase, Firebase, dll).
- File upload hanya preview di browser, belum disimpan ke server. Butuh storage seperti Cloudinary atau Supabase Storage.
