# Platform MBG - Makan Bergizi Gratis

Platform web untuk pengambilan Makan Bergizi Gratis (MBG) dengan fitur color picker untuk kustomisasi tema warna dan **integrasi Google Sheets**.

## 🎨 Fitur Utama

- **Color Picker**: Pilih warna tema sesuai keinginan (Primary, Secondary, Accent)
- **Form Pengambilan**: Formulir lengkap untuk mengajukan pengambilan makanan
- **Form Pengembalian**: Formulir untuk mencatat pengembalian wadah makanan
- **Google Sheets Integration**: Data otomatis tersimpan ke Google Spreadsheet
- **Dashboard Statistik**: Lihat total pengambilan, data hari ini, dan pengguna aktif
- **Riwayat Pengambilan**: Tracking semua pengambilan makanan dengan status
- **Responsive Design**: Tampilan optimal di desktop, tablet, dan mobile
- **Local Storage**: Data tersimpan di browser (warna tema & riwayat)

## 📊 Integrasi Google Sheets

Platform ini bisa menyimpan data langsung ke Google Sheets dengan informasi:

### Data Pengambilan:
- Timestamp
- Nama Lengkap
- NIK
- **Kelas** (contoh: 5A, 6B)
- Lokasi Pengambilan
- Waktu Pengambilan
- Jumlah Porsi
- Catatan
- Status (Menunggu/Selesai/Batal)

### Data Pengembalian:
- Timestamp
- Nama Lengkap
- NIK
- **Kelas**
- Lokasi Pengembalian
- Waktu Pengembalian
- Kondisi Wadah (Baik/Rusak Ringan/Rusak Berat/Hilang)
- Catatan

## 🚀 Cara Setup

### Setup Cepat:
1. Baca file **`CARA_SETUP.md`** untuk panduan singkat
2. Baca file **`SETUP_GOOGLE_SHEETS.md`** untuk panduan detail

### Ringkasan:
1. Buat Google Spreadsheet dengan 2 sheet
2. Setup Google Apps Script (copy dari `google-apps-script.js`)
3. Deploy sebagai Web App
4. Copy URL dan paste ke `config.js`
5. Buka `index.html` dan test!

## 🎯 Cara Menggunakan

### Pengambilan MBG:
1. Buka website
2. Isi form "Pengambilan Makanan":
   - Nama Lengkap
   - NIK
   - **Kelas** (contoh: 5A)
   - Lokasi Pengambilan
   - Waktu Pengambilan
   - Jumlah Porsi
   - Catatan (opsional)
3. Klik "Ajukan Pengambilan"
4. Data otomatis masuk ke Google Sheets!

### Pengembalian MBG:
1. Scroll ke form "Pengembalian Makanan"
2. Isi data pengembalian:
   - Nama Lengkap
   - NIK
   - **Kelas**
   - Lokasi Pengembalian
   - Waktu Pengembalian
   - Kondisi Wadah
   - Catatan (opsional)
3. Klik "Kirim Pengembalian"
4. Status di sheet "Pengambilan MBG" otomatis update jadi "Selesai"

## 🎨 Fitur Color Picker

- **Warna Utama**: Warna primary untuk header dan elemen utama
- **Warna Sekunder**: Warna secondary untuk gradient dan aksen
- **Warna Aksen**: Warna untuk tombol dan highlight
- **Reset Warna**: Kembalikan ke warna default
- **Auto Save**: Warna tersimpan otomatis di browser

Warna default:
- Primary: #4CAF50 (Hijau)
- Secondary: #2196F3 (Biru)
- Accent: #FF9800 (Orange)

## 📱 Teknologi

- HTML5
- CSS3 (Custom Properties/Variables)
- Vanilla JavaScript
- Google Apps Script API
- Local Storage API
- Responsive Design

## 🎯 Lokasi Pengambilan

- SD Negeri 1 Jakarta
- SD Negeri 2 Jakarta
- Puskesmas Kelapa Gading
- Puskesmas Cempaka Putih
- Kantor Kelurahan Menteng

## ⏰ Waktu Pengambilan

- Pagi: 07:00 - 09:00
- Siang: 11:00 - 13:00
- Sore: 16:00 - 18:00

## 📊 Status Pengambilan

- **Selesai**: Makanan sudah diambil dan dikembalikan
- **Menunggu**: Menunggu konfirmasi atau belum dikembalikan
- **Batal**: Pengambilan dibatalkan

## 💾 Data Storage

Data disimpan di 2 tempat:
1. **Google Sheets** - Data permanen di cloud
2. **Local Storage** - Backup di browser

## 📁 Struktur File

```
├── index.html                  # Halaman utama
├── style.css                   # Styling
├── script.js                   # Logic website
├── config.js                   # ⚠️ Konfigurasi (edit ini!)
├── google-sheets.js            # Logic Google Sheets
├── google-apps-script.js       # Kode untuk Apps Script
├── README.md                   # File ini
├── CARA_SETUP.md              # Panduan setup singkat
└── SETUP_GOOGLE_SHEETS.md     # Panduan setup detail
```

## 🔧 Konfigurasi

Edit file `config.js`:

```javascript
const CONFIG = {
    GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_ID/exec',
    ENABLE_GOOGLE_SHEETS: true,
    DEBUG: true
};
```

## 🛡️ Keamanan

- URL Apps Script bersifat publik tapi hanya terima POST request
- Data dikirim via HTTPS (aman)
- Hanya pemilik spreadsheet yang bisa lihat data
- Tidak ada password/token yang perlu disimpan

## 📝 Troubleshooting

Lihat file `CARA_SETUP.md` bagian Troubleshooting untuk solusi masalah umum.

## 🎉 Fitur Otomatis

- ✅ Data pengambilan otomatis masuk ke Google Sheets
- ✅ Data pengembalian otomatis masuk ke sheet terpisah
- ✅ Status otomatis update saat ada pengembalian
- ✅ Timestamp otomatis tercatat
- ✅ Loading indicator saat kirim data
- ✅ Notifikasi sukses/error

## 📝 Lisensi

© 2026 Platform MBG - Makan Bergizi Gratis

---

**Selamat menggunakan Platform MBG! 🍽️**

Untuk bantuan setup, baca:
- `CARA_SETUP.md` - Panduan singkat
- `SETUP_GOOGLE_SHEETS.md` - Panduan lengkap
