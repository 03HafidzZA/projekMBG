/**
 * Konfigurasi untuk Platform MBG
 * Ganti GOOGLE_SCRIPT_URL dengan URL dari Google Apps Script Anda
 */

const CONFIG = {
    // URL Google Apps Script Web App
    // Format: https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
    GOOGLE_SCRIPT_URL: 'YOUR_GOOGLE_APPS_SCRIPT_URL',
    
    // Enable/disable Google Sheets integration
    ENABLE_GOOGLE_SHEETS: true,
    
    // Timeout untuk request (ms)
    REQUEST_TIMEOUT: 10000,
    
    // Debug mode
    DEBUG: true
};

// Jangan ubah kode di bawah ini
if (CONFIG.DEBUG) {
    console.log('MBG Config loaded:', CONFIG);
}
