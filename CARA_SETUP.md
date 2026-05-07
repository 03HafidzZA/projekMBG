# 🚀 Cara Setup Platform MBG dengan Google Sheets

## 📋 Ringkasan Singkat

Platform ini sekarang bisa menyimpan data pengambilan dan pengembalian MBG langsung ke Google Sheets!

### ✨ Fitur Baru:
1. **Form Pengambilan** → Data masuk ke sheet "Pengambilan MBG"
2. **Form Pengembalian** → Data masuk ke sheet "Pengembalian MBG"
3. **Auto Update Status** → Status otomatis berubah saat ada pengembalian
4. **Data Kelas** → Sekarang ada field kelas di form

---

## 🎯 Setup Cepat (5 Langkah)

### 1️⃣ Buat Google Spreadsheet
- Buka https://sheets.google.com
- Buat spreadsheet baru: "Data MBG"
- Buat 2 sheet:
  - `Pengambilan MBG`
  - `Pengembalian MBG`

### 2️⃣ Setup Google Apps Script
- Di spreadsheet, klik **Extensions** → **Apps Script**
- Copy semua kode dari file `google-apps-script.js`
- Paste ke Apps Script editor
- Klik **Save** (💾)

### 3️⃣ Deploy Web App
- Klik **Deploy** → **New deployment**
- Pilih type: **Web app**
- Setting:
  - Execute as: **Me**
  - Who has access: **Anyone**
- Klik **Deploy**
- **Copy URL** yang muncul

### 4️⃣ Konfigurasi Website
- Buka file `config.js`
- Ganti baris ini:
```javascript
GOOGLE_SCRIPT_URL: 'YOUR_GOOGLE_APPS_SCRIPT_URL',
```
Dengan URL yang Anda copy, contoh:
```javascript
GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxxx.../exec',
```

### 5️⃣ Test!
- Buka `index.html` di browser
- Isi form pengambilan
- Cek Google Sheets → Data harus muncul! ✅

---

## 📊 Format Data di Google Sheets

### Sheet "Pengambilan MBG":
| Timestamp | Nama | NIK | Kelas | Lokasi | Waktu Ambil | Jumlah Porsi | Catatan | Status |
|-----------|------|-----|-------|--------|-------------|--------------|---------|--------|
| 4/5/2026 10:30 | Budi | 123... | 5A | SD Negeri 1 | Siang | 2 | - | Menunggu |

### Sheet "Pengembalian MBG":
| Timestamp | Nama | NIK | Kelas | Lokasi | Waktu Kembali | Kondisi | Catatan |
|-----------|------|-----|-------|--------|---------------|---------|---------|
| 4/5/2026 14:00 | Budi | 123... | 5A | SD Negeri 1 | Sore | Baik | Bersih |

---

## 🔧 Troubleshooting

### ❌ Data tidak masuk ke Sheets
**Solusi:**
1. Cek console browser (tekan F12) untuk error
2. Pastikan URL di `config.js` benar
3. Pastikan nama sheet persis: "Pengambilan MBG" dan "Pengembalian MBG"
4. Coba deploy ulang Apps Script

### ❌ Error "Authorization required"
**Solusi:**
1. Buka Apps Script
2. Klik **Deploy** → **Manage deployments**
3. Klik ✏️ Edit
4. Pastikan "Who has access" = **Anyone**
5. Deploy ulang

### ❌ CORS Error
**Solusi:**
- Pastikan URL berakhiran `/exec` bukan `/dev`
- Gunakan URL dari "New deployment", bukan "Test deployment"

### ⚠️ Loading terus menerus
**Solusi:**
- Ini normal karena mode `no-cors`
- Data tetap masuk ke Sheets
- Cek Google Sheets untuk konfirmasi

---

## 🎨 Cara Menggunakan

### Pengambilan MBG:
1. Isi form "Pengambilan Makanan"
2. Masukkan: Nama, NIK, **Kelas**, Lokasi, Waktu, Jumlah
3. Klik "Ajukan Pengambilan"
4. Data masuk ke Google Sheets dengan status "Menunggu"

### Pengembalian MBG:
1. Isi form "Pengembalian Makanan"
2. Masukkan: Nama, NIK, **Kelas**, Lokasi, Waktu, Kondisi
3. Klik "Kirim Pengembalian"
4. Data masuk ke sheet "Pengembalian MBG"
5. Status di sheet "Pengambilan MBG" otomatis berubah jadi "Selesai"

---

## 📱 Mode Offline

Jika Google Sheets tidak dikonfigurasi:
- Data tetap tersimpan di **localStorage** browser
- Muncul notifikasi: "Google Sheets tidak dikonfigurasi"
- Riwayat tetap bisa dilihat di website

---

## 🔐 Keamanan

- URL Apps Script bersifat publik tapi hanya terima POST request
- Data dikirim via HTTPS (aman)
- Tidak ada password/token yang perlu disimpan
- Hanya pemilik spreadsheet yang bisa lihat data

---

## 📝 File-file Penting

- `index.html` - Halaman utama dengan 2 form
- `config.js` - **Konfigurasi URL Google Sheets** ⚠️
- `google-sheets.js` - Logic pengiriman data
- `google-apps-script.js` - Kode untuk Google Apps Script
- `script.js` - Logic website
- `style.css` - Styling

---

## 🎉 Selesai!

Sekarang platform MBG Anda sudah terhubung dengan Google Sheets dan bisa tracking:
- ✅ Siapa yang mengambil makanan
- ✅ Kelas berapa
- ✅ Kapan diambil
- ✅ Kapan dikembalikan
- ✅ Kondisi wadah

**Butuh bantuan?** Baca file `SETUP_GOOGLE_SHEETS.md` untuk panduan detail!
