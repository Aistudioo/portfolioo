# 📸 Panduan Mengganti Foto Portfolio

## 🎯 Lokasi Foto yang Perlu Diganti

Foto Anda muncul di 2 file utama:

### 1. **Hero Section** (`/components/Hero.tsx`)
**Baris 184** - Foto profile besar di halaman utama

```tsx
<ImageWithFallback
  src="URL_FOTO_ANDA_DI_SINI"
  alt="Profile photo"
  className="w-full h-full rounded-full object-cover border-4 border-orange-500/50"
/>
```

### 2. **SEO Meta Tags** (`/components/SEOHead.tsx`)
**Baris 21 & 28** - Untuk preview di social media

```tsx
{ property: 'og:image', content: 'URL_FOTO_ANDA_DI_SINI' },
// dan
{ name: 'twitter:image', content: 'URL_FOTO_ANDA_DI_SINI' },
```

---

## 📋 Langkah-Langkah Mengganti Foto

### **Cara 1: Upload ke Imgur (Paling Mudah - Gratis)**

1. Buka https://imgur.com/upload
2. Upload foto Anda
3. Klik kanan pada foto yang sudah diupload
4. Pilih "Copy image address"
5. Paste URL tersebut di file yang disebutkan di atas

**Contoh URL Imgur:**
```
https://i.imgur.com/ABCD123.jpg
```

---

### **Cara 2: Upload ke Cloudinary (Professional)**

1. Daftar gratis di https://cloudinary.com
2. Login ke dashboard
3. Upload foto Anda
4. Copy "Secure URL" dari detail foto
5. Paste URL tersebut di kode

**Contoh URL Cloudinary:**
```
https://res.cloudinary.com/username/image/upload/v1234567890/photo.jpg
```

---

### **Cara 3: GitHub Repository (untuk Developer)**

1. Upload foto ke repository GitHub Anda
2. Buka file foto di GitHub
3. Klik tombol "Raw"
4. Copy URL dari address bar
5. Paste URL tersebut di kode

**Contoh URL GitHub:**
```
https://raw.githubusercontent.com/username/repo/main/photo.jpg
```

---

## ✅ Spesifikasi Foto yang Direkomendasikan

- **Format:** JPG atau PNG
- **Resolusi:** Minimal 500x500px (ideal: 1000x1000px atau lebih)
- **Aspect Ratio:** Square (1:1) - karena akan ditampilkan bulat
- **Background:** Profesional (solid color atau blur background)
- **Ukuran File:** Maksimal 2MB untuk loading cepat
- **Posisi:** Headshot atau portrait (wajah terlihat jelas)

---

## 🔄 Alternatif: Gunakan URL dari Website Lain

Jika foto Anda sudah ada di:
- LinkedIn profile photo
- Instagram
- Website pribadi lainnya

Anda bisa copy URL gambar tersebut dengan cara:
1. Klik kanan pada foto
2. Pilih "Copy image address"
3. Paste di kode

---

## 🚨 Troubleshooting

**Foto tidak muncul?**
- Pastikan URL benar dan bisa diakses di browser
- Pastikan website hosting mengizinkan external linking
- Cek apakah URL dimulai dengan `https://` (bukan `http://`)

**Foto terlihat blur?**
- Upload foto dengan resolusi lebih tinggi
- Minimal 1000x1000px untuk hasil terbaik

**Foto terpotong aneh?**
- Pastikan foto berbentuk persegi (square)
- Posisikan wajah di tengah foto sebelum upload

---

## 💡 Tips Pro

1. **Untuk hasil terbaik:** Gunakan foto professional dengan background blur atau solid color
2. **Konsistensi:** Gunakan foto yang sama dengan LinkedIn/social media Anda
3. **Lighting:** Pastikan pencahayaan bagus (wajah terlihat jelas)
4. **Expression:** Senyum natural & profesional

---

## 📞 Butuh Bantuan?

Jika masih bingung, Anda bisa:
1. Upload foto ke Imgur
2. Copy URL-nya
3. Kasih tahu saya URL-nya, nanti saya bantu update di kode! 😊
