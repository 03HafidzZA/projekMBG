/**
 * Module untuk integrasi Google Sheets
 * Menangani pengiriman data ke Google Spreadsheet
 */

class GoogleSheetsAPI {
    constructor(scriptUrl) {
        this.scriptUrl = scriptUrl;
        this.timeout = CONFIG.REQUEST_TIMEOUT || 10000;
    }

    /**
     * Kirim data pengambilan MBG ke Google Sheets
     */
    async kirimPengambilan(data) {
        const payload = {
            action: 'tambah_pengambilan',
            nama: data.nama,
            nik: data.nik,
            kelas: data.kelas,
            lokasi: data.lokasi,
            waktu: data.waktu,
            jumlah: data.jumlah,
            catatan: data.catatan || ''
        };

        return await this.sendRequest(payload);
    }

    /**
     * Kirim data pengembalian MBG ke Google Sheets
     */
    async kirimPengembalian(data) {
        const payload = {
            action: 'tambah_pengembalian',
            nama: data.nama,
            nik: data.nik,
            kelas: data.kelas,
            lokasi: data.lokasi,
            waktu: data.waktu,
            kondisi: data.kondisi,
            catatan: data.catatan || ''
        };

        return await this.sendRequest(payload);
    }

    /**
     * Ambil data dari Google Sheets
     */
    async getData(type = 'pengambilan') {
        const payload = {
            action: 'get_data',
            type: type
        };

        return await this.sendRequest(payload);
    }

    /**
     * Kirim request ke Google Apps Script
     */
    async sendRequest(payload) {
        try {
            if (CONFIG.DEBUG) {
                console.log('Sending to Google Sheets:', payload);
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);

            const response = await fetch(this.scriptUrl, {
                method: 'POST',
                mode: 'no-cors', // Penting untuk Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // Karena mode no-cors, kita tidak bisa membaca response
            // Anggap sukses jika tidak ada error
            if (CONFIG.DEBUG) {
                console.log('Request sent successfully');
            }

            return {
                success: true,
                message: 'Data berhasil dikirim ke Google Sheets'
            };

        } catch (error) {
            console.error('Error sending to Google Sheets:', error);
            
            if (error.name === 'AbortError') {
                return {
                    success: false,
                    message: 'Request timeout. Silakan coba lagi.'
                };
            }

            return {
                success: false,
                message: 'Gagal mengirim data: ' + error.message
            };
        }
    }

    /**
     * Test koneksi ke Google Sheets
     */
    async testConnection() {
        try {
            const response = await fetch(this.scriptUrl, {
                method: 'GET',
                mode: 'cors'
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Connection test:', data);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Connection test failed:', error);
            return false;
        }
    }
}

// Inisialisasi Google Sheets API
let googleSheetsAPI = null;

if (CONFIG.ENABLE_GOOGLE_SHEETS && CONFIG.GOOGLE_SCRIPT_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
    googleSheetsAPI = new GoogleSheetsAPI(CONFIG.GOOGLE_SCRIPT_URL);
    
    if (CONFIG.DEBUG) {
        console.log('Google Sheets API initialized');
    }
} else {
    console.warn('Google Sheets integration disabled. Please configure GOOGLE_SCRIPT_URL in config.js');
}

/**
 * Helper function untuk menampilkan loading overlay
 */
function showLoading(show = true) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = show ? 'flex' : 'none';
    }
}
