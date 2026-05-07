/**
 * Google Apps Script untuk Platform MBG
 * Deploy sebagai Web App untuk menerima data dari website
 */

// Nama sheet di Google Spreadsheet
const SHEET_PENGAMBILAN = 'Pengambilan MBG';
const SHEET_PENGEMBALIAN = 'Pengembalian MBG';

/**
 * Handle POST request dari website
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    let result;
    
    switch(action) {
      case 'tambah_pengambilan':
        result = tambahPengambilan(data);
        break;
      case 'tambah_pengembalian':
        result = tambahPengembalian(data);
        break;
      case 'get_data':
        result = getData(data.type);
        break;
      default:
        result = { success: false, message: 'Action tidak valid' };
    }
    
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Error: ' + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET request (untuk testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'OK',
      message: 'MBG API is running',
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Tambah data pengambilan MBG
 */
function tambahPengambilan(data) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_PENGAMBILAN);
    
    // Buat sheet jika belum ada
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_PENGAMBILAN);
      // Tambah header
      sheet.appendRow([
        'Timestamp',
        'Nama',
        'NIK',
        'Kelas',
        'Lokasi',
        'Waktu Ambil',
        'Jumlah Porsi',
        'Catatan',
        'Status'
      ]);
      
      // Format header
      const headerRange = sheet.getRange(1, 1, 1, 9);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4CAF50');
      headerRange.setFontColor('#FFFFFF');
    }
    
    // Tambah data baru
    sheet.appendRow([
      new Date(),
      data.nama || '',
      data.nik || '',
      data.kelas || '',
      data.lokasi || '',
      data.waktu || '',
      data.jumlah || 1,
      data.catatan || '',
      'Menunggu'
    ]);
    
    return {
      success: true,
      message: 'Data pengambilan berhasil disimpan',
      timestamp: new Date().toISOString()
    };
    
  } catch(error) {
    return {
      success: false,
      message: 'Error menyimpan data: ' + error.toString()
    };
  }
}

/**
 * Tambah data pengembalian MBG
 */
function tambahPengembalian(data) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_PENGEMBALIAN);
    
    // Buat sheet jika belum ada
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_PENGEMBALIAN);
      // Tambah header
      sheet.appendRow([
        'Timestamp',
        'Nama',
        'NIK',
        'Kelas',
        'Lokasi',
        'Waktu Kembali',
        'Kondisi',
        'Catatan'
      ]);
      
      // Format header
      const headerRange = sheet.getRange(1, 1, 1, 8);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#2196F3');
      headerRange.setFontColor('#FFFFFF');
    }
    
    // Tambah data baru
    sheet.appendRow([
      new Date(),
      data.nama || '',
      data.nik || '',
      data.kelas || '',
      data.lokasi || '',
      data.waktu || '',
      data.kondisi || 'Baik',
      data.catatan || ''
    ]);
    
    // Update status di sheet pengambilan
    updateStatusPengambilan(data.nik, 'Selesai');
    
    return {
      success: true,
      message: 'Data pengembalian berhasil disimpan',
      timestamp: new Date().toISOString()
    };
    
  } catch(error) {
    return {
      success: false,
      message: 'Error menyimpan data: ' + error.toString()
    };
  }
}

/**
 * Update status pengambilan
 */
function updateStatusPengambilan(nik, status) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_PENGAMBILAN);
    
    if (!sheet) return;
    
    const data = sheet.getDataRange().getValues();
    
    // Cari baris dengan NIK yang sama (dari bawah ke atas untuk data terbaru)
    for (let i = data.length - 1; i > 0; i--) {
      if (data[i][2] === nik && data[i][8] === 'Menunggu') {
        sheet.getRange(i + 1, 9).setValue(status);
        break;
      }
    }
  } catch(error) {
    Logger.log('Error update status: ' + error.toString());
  }
}

/**
 * Ambil data dari spreadsheet
 */
function getData(type) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = type === 'pengambilan' ? SHEET_PENGAMBILAN : SHEET_PENGEMBALIAN;
    const sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return {
        success: false,
        message: 'Sheet tidak ditemukan'
      };
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const rows = data.slice(1);
    
    // Convert ke array of objects
    const result = rows.map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        obj[header] = row[index];
      });
      return obj;
    });
    
    return {
      success: true,
      data: result,
      count: result.length
    };
    
  } catch(error) {
    return {
      success: false,
      message: 'Error mengambil data: ' + error.toString()
    };
  }
}

/**
 * Fungsi untuk testing manual
 */
function testTambahPengambilan() {
  const testData = {
    action: 'tambah_pengambilan',
    nama: 'Test User',
    nik: '1234567890123456',
    kelas: '5A',
    lokasi: 'SD Negeri 1 Jakarta',
    waktu: 'Siang (11:00 - 13:00)',
    jumlah: 2,
    catatan: 'Test data'
  };
  
  const result = tambahPengambilan(testData);
  Logger.log(result);
}

/**
 * Fungsi untuk testing pengembalian
 */
function testTambahPengembalian() {
  const testData = {
    action: 'tambah_pengembalian',
    nama: 'Test User',
    nik: '1234567890123456',
    kelas: '5A',
    lokasi: 'SD Negeri 1 Jakarta',
    waktu: 'Sore (16:00 - 18:00)',
    kondisi: 'Baik',
    catatan: 'Semua bersih'
  };
  
  const result = tambahPengembalian(testData);
  Logger.log(result);
}
