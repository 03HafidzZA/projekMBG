# 📊 Setup Google Sheets Integration

Panduan lengkap untuk menghubungkan Platform MBG dengan Google Sheets.

## 🎯 Langkah 1: Buat Google Spreadsheet

1. Buka [Google Sheets](https://sheets.google.com)
2. Buat spreadsheet baru dengan nama "Data MBG"
3. Buat 2 sheet:
   - **Sheet 1**: "Pengambilan MBG"
   - **Sheet 2**: "Pengembalian MBG"

### Format Sheet "Pengambilan MBG":
| Timestamp | Nama | NIK | Kelas | Lokasi | Waktu Ambil | Jumlah Porsi | Catatan | Status |
|-----------|------|-----|-------|--------|-------------|--------------|---------|--------|

### Format Sheet "Pengembalian MBG":
| Timestamp | Nama | NIK | Kelas | Lokasi | Waktu Kembali | Kondisi | Catatan |
|-----------|------|-----|-------|--------|---------------|---------|---------|

## 🔧 Langkah 2: Setup Google Apps Script

1. Di Google Sheets, klik **Extensions** > **Apps Script**
2. Hapus kode default
3. Copy-paste kode dari file `google-apps-script.js` yang sudah saya buat
4. Klik **Save** (💾)
5. Beri nama project: "MBG API"

## 🚀 Langkah 3: Deploy Web App

1. Klik **Deploy** > **New deployment**
2. Klik ⚙️ (gear icon) > pilih **Web app**
3. Isi konfigurasi:
   - **Description**: MBG API v1
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Klik **Deploy**
5. **Authorize access** (login dengan akun Google Anda)
6. **Copy Web App URL** yang muncul (format: `https://script.google.com/macros/s/...../exec`)

## 🔗 Langkah 4: Hubungkan ke Website

1. Buka file `config.js` yang sudah saya buat
2. Ganti `YOUR_GOOGLE_APPS_SCRIPT_URL` dengan URL yang Anda copy tadi:

```javascript
const CONFIG = {
    GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
};
```

3. Save file

## ✅ Langkah 5: Testing

1. Buka `index.html` di browser
2. Isi form pengambilan MBG
3. Klik "Ajukan Pengambilan"
4. Cek Google Sheets - data harus muncul!

## 🔄 Update Deployment (Jika Ada Perubahan)

Jika Anda mengubah kode Apps Script:
1. Klik **Deploy** > **Manage deployments**
2. Klik ✏️ (edit icon)
3. Ubah **Version** ke "New version"
4. Klik **Deploy**

## 🛡️ Keamanan

- URL Apps Script bersifat publik tapi hanya bisa diakses via POST request
- Tambahkan validasi di Apps Script jika perlu
- Jangan share URL ke publik jika data sensitif

## 📝 Troubleshooting

### Error: "Authorization required"
- Pastikan Anda sudah authorize Apps Script
- Coba deploy ulang

### Data tidak masuk ke Sheets
- Cek console browser (F12) untuk error
- Pastikan URL di `config.js` sudah benar
- Pastikan nama sheet sesuai: "Pengambilan MBG" dan "Pengembalian MBG"

### CORS Error
- Pastikan deployment setting "Who has access" = "Anyone"
- Gunakan URL yang berakhiran `/exec` bukan `/dev`

## 🎉 Selesai!

Website Anda sekarang terhubung dengan Google Sheets!
