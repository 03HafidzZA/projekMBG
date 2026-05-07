// Color Picker Functionality
const primaryColorPicker = document.getElementById('primaryColor');
const secondaryColorPicker = document.getElementById('secondaryColor');
const accentColorPicker = document.getElementById('accentColor');
const resetColorsBtn = document.getElementById('resetColors');

// Default colors
const defaultColors = {
    primary: '#4CAF50',
    secondary: '#2196F3',
    accent: '#FF9800'
};

// Load saved colors from localStorage
function loadSavedColors() {
    const savedPrimary = localStorage.getItem('primaryColor');
    const savedSecondary = localStorage.getItem('secondaryColor');
    const savedAccent = localStorage.getItem('accentColor');

    if (savedPrimary) {
        primaryColorPicker.value = savedPrimary;
        updateColor('--primary-color', savedPrimary);
    }
    if (savedSecondary) {
        secondaryColorPicker.value = savedSecondary;
        updateColor('--secondary-color', savedSecondary);
    }
    if (savedAccent) {
        accentColorPicker.value = savedAccent;
        updateColor('--accent-color', savedAccent);
    }
}

// Update CSS variable and save to localStorage
function updateColor(variable, color) {
    document.documentElement.style.setProperty(variable, color);
    
    // Save to localStorage
    const variableMap = {
        '--primary-color': 'primaryColor',
        '--secondary-color': 'secondaryColor',
        '--accent-color': 'accentColor'
    };
    localStorage.setItem(variableMap[variable], color);
}

// Event listeners for color pickers
primaryColorPicker.addEventListener('input', (e) => {
    updateColor('--primary-color', e.target.value);
});

secondaryColorPicker.addEventListener('input', (e) => {
    updateColor('--secondary-color', e.target.value);
});

accentColorPicker.addEventListener('input', (e) => {
    updateColor('--accent-color', e.target.value);
});

// Reset colors to default
resetColorsBtn.addEventListener('click', () => {
    primaryColorPicker.value = defaultColors.primary;
    secondaryColorPicker.value = defaultColors.secondary;
    accentColorPicker.value = defaultColors.accent;
    
    updateColor('--primary-color', defaultColors.primary);
    updateColor('--secondary-color', defaultColors.secondary);
    updateColor('--accent-color', defaultColors.accent);
    
    showToast('Warna berhasil direset!', 'success');
});

// Load saved colors on page load
loadSavedColors();

// Form Handling
const mbgForm = document.getElementById('mbgForm');
const historyList = document.getElementById('historyList');

// Load history from localStorage
function loadHistory() {
    const history = JSON.parse(localStorage.getItem('mbgHistory') || '[]');
    return history;
}

// Save history to localStorage
function saveHistory(history) {
    localStorage.setItem('mbgHistory', JSON.stringify(history));
}

// Format date
function formatDate(date) {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(date).toLocaleDateString('id-ID', options);
}

// Get location name
function getLocationName(value) {
    const locations = {
        'smk-telkom-malang': 'SMK Telkom Malang'
    };
    return locations[value] || value;
}

// Get time name
function getTimeName(value) {
    const times = {
        'pagi': 'Pagi (07:00 - 09:00)',
        'siang': 'Siang (11:00 - 13:00)',
        'sore': 'Sore (16:00 - 18:00)'
    };
    return times[value] || value;
}

// Render history
function renderHistory() {
    const history = loadHistory();
    
    if (history.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #999;">Belum ada riwayat pengambilan</p>';
        return;
    }
    
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-header">
                <span class="history-date">${formatDate(item.date)}</span>
                <span class="status-badge status-${item.status}">${item.statusText}</span>
            </div>
            <div class="history-body">
                <p><strong>Nama:</strong> ${item.nama}</p>
                <p><strong>Kelas:</strong> ${item.kelas || '-'}</p>
                <p><strong>Lokasi:</strong> ${item.lokasi}</p>
                <p><strong>Waktu:</strong> ${item.waktu}</p>
                <p><strong>Porsi:</strong> ${item.jumlah}</p>
                ${item.catatan ? `<p><strong>Catatan:</strong> ${item.catatan}</p>` : ''}
            </div>
        </div>
    `).join('');
}

// Handle form submission - Pengambilan
mbgForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        nama: document.getElementById('nama').value,
        kelas: document.getElementById('kelas').value,
        lokasi: getLocationName(document.getElementById('lokasi').value),
        waktu: getTimeName(document.getElementById('waktu').value),
        jumlah: document.getElementById('jumlah').value,
        catatan: document.getElementById('catatan').value,
        date: new Date().toISOString(),
        status: 'pending',
        statusText: 'Menunggu'
    };
    
    // Kirim ke Google Sheets jika diaktifkan
    if (googleSheetsAPI) {
        showLoading(true);
        
        const result = await googleSheetsAPI.kirimPengambilan({
            nama: formData.nama,
            kelas: formData.kelas,
            lokasi: formData.lokasi,
            waktu: formData.waktu,
            jumlah: formData.jumlah,
            catatan: formData.catatan
        });
        
        showLoading(false);
        
        if (!result.success) {
            showToast('Gagal mengirim ke Google Sheets: ' + result.message, 'error');
            // Tetap simpan ke localStorage sebagai backup
        } else {
            showToast('Data berhasil dikirim ke Google Sheets!', 'success');
        }
    }
    
    // Get existing history
    const history = loadHistory();
    
    // Add new entry at the beginning
    history.unshift(formData);
    
    // Save to localStorage
    saveHistory(history);
    
    // Re-render history
    renderHistory();
    
    // Reset form
    mbgForm.reset();
    
    // Show success message
    if (!googleSheetsAPI) {
        showToast('Pengajuan berhasil dikirim! Silakan tunggu konfirmasi.', 'success');
    }
    
    // Update stats
    updateStats();
});

// Handle form submission - Pengembalian
const pengembalianForm = document.getElementById('pengembalianForm');
if (pengembalianForm) {
    pengembalianForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            nama: document.getElementById('nama_kembali').value,
            kelas: document.getElementById('kelas_kembali').value,
            lokasi: getLocationName(document.getElementById('lokasi_kembali').value),
            waktu: getTimeName(document.getElementById('waktu_kembali').value),
            kondisi: document.getElementById('kondisi').value,
            catatan: document.getElementById('catatan_kembali').value,
            date: new Date().toISOString()
        };
        
        // Kirim ke Google Sheets jika diaktifkan
        if (googleSheetsAPI) {
            showLoading(true);
            
            const result = await googleSheetsAPI.kirimPengembalian(formData);
            
            showLoading(false);
            
            if (!result.success) {
                showToast('Gagal mengirim ke Google Sheets: ' + result.message, 'error');
                return;
            }
            
            showToast('Pengembalian berhasil dicatat!', 'success');
        } else {
            showToast('Pengembalian berhasil dicatat!', 'success');
        }
        
        // Reset form
        pengembalianForm.reset();
    });
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Update statistics
function updateStats() {
    const history = loadHistory();
    const today = new Date().toDateString();
    const todayCount = history.filter(item => 
        new Date(item.date).toDateString() === today
    ).length;
    
    // Update stat numbers (you can customize this based on your needs)
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers[0]) statNumbers[0].textContent = history.length;
    if (statNumbers[1]) statNumbers[1].textContent = todayCount;
}

// Initialize
renderHistory();
updateStats();

// Smooth scroll for navigation
document.querySelectorAll('.nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        
        if (target.startsWith('#')) {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.stat-card, .form-section, .history-section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});
