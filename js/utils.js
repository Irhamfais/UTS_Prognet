// utils.js

// Dependencies: productDatabase, currentUser (Global variables)

/**
 * Memformat tanggal string menjadi format bahasa Indonesia
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', options);
}

/**
 * Fungsi animasi angka dari start ke end untuk score percentage
 */
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '%';
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

/**
 * Mengupdate progress bar rating dan menganimasikan skor
 */
function updateQualityBar(barId, scoreId, value) {
    const bar = document.getElementById(barId);
    const scoreElement = document.getElementById(scoreId);
    
    // Reset bar untuk animasi
    bar.style.width = '0%';
    scoreElement.textContent = '0%';
    
    // Animasi setelah delay
    setTimeout(() => {
        bar.style.width = value + '%';
        
        // Animasi angka
        animateValue(scoreElement, 0, value, 1000);
    }, 100);
}

/**
 * Menampilkan hasil verifikasi produk ke DOM
 */
function displayResult(product, code) {
    // Ambil elemen yang diperlukan
    const resultContainer = document.getElementById('resultContainer');
    const statusBadge = document.getElementById('statusBadge');
    
    // Show result container
    resultContainer.style.display = 'block';
    
    // Update status badge
    if (product.status === 'verified') {
        statusBadge.textContent = 'TERVERIFIKASI';
        statusBadge.className = 'status-badge status-verified';
    } else {
        statusBadge.textContent = 'KEDALUWARSA';
        statusBadge.className = 'status-badge status-expired';
    }
    
    // Update product information
    document.getElementById('productName').textContent = product.name;
    document.getElementById('regNumber').textContent = code;
    document.getElementById('producer').textContent = product.producer;
    document.getElementById('expiryDate').textContent = formatDate(product.expiryDate);
    document.getElementById('certifications').textContent = product.certifications.join(', ');
    
    // Update quality bars
    updateQualityBar('hygieneBar', 'hygieneScore', product.ratings.hygiene);
    updateQualityBar('qualityBar', 'qualityScore', product.ratings.quality);
    updateQualityBar('trustBar', 'trustScore', product.ratings.trust);
    
    // Scroll ke hasil
    setTimeout(() => {
        resultContainer.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }, 100);
}