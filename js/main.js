// main.js

// Dependencies: 
// - Global variables: productDatabase, usersDatabase, currentUser
// - Functions: displayResult, updateQualityBar (imported from utils.js)

// ===============================================
// 1. UI & Session Management
// ===============================================

// Check if user is logged in on page load
function checkLoginStatus() {
    // Mengambil data user dari sessionStorage (simulasi sesi)
    const savedUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
    
    if (savedUser) {
        // Update global variable 'currentUser' (dari data.js)
        currentUser = savedUser; 
        updateUIForLoggedInUser();
    } else {
        updateUIForLoggedOutUser();
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    const loginOverlay = document.getElementById('loginOverlay');
    const authButton = document.getElementById('authButton');
    const userWelcome = document.getElementById('userWelcome');
    const userName = document.getElementById('userName');
    const verificationContent = document.querySelector('.verification-content');

    // Sembunyikan login overlay & hapus blur
    if (loginOverlay) loginOverlay.classList.add('hidden');
    // Class 'blurred' ditambahkan di CSS baru, pastikan dihapus saat login
    if (verificationContent) verificationContent.classList.remove('blurred');
    
    // Update auth button (Keluar)
    if (authButton) {
        authButton.textContent = 'Keluar';
        authButton.onclick = handleLogout;
    }
    
    // Tampilkan user welcome
    if (userWelcome && userName && currentUser) {
        userName.textContent = currentUser.name;
        userWelcome.style.display = 'block';
    }
}

// Update UI for logged out user
function updateUIForLoggedOutUser() {
    const loginOverlay = document.getElementById('loginOverlay');
    const authButton = document.getElementById('authButton');
    const userWelcome = document.getElementById('userWelcome');
    const verificationContent = document.querySelector('.verification-content');
    
    // Tampilkan login overlay & berikan blur
    if (loginOverlay) loginOverlay.classList.remove('hidden');
    if (verificationContent) verificationContent.classList.add('blurred');
    
    // Update auth button (Masuk)
    if (authButton) {
        authButton.textContent = 'Masuk';
        // Hapus handler lama (logout) dan pasang handler baru (openLoginModal)
        authButton.onclick = openLoginModal; 
    }
    
    // Sembunyikan user welcome
    if (userWelcome) userWelcome.style.display = 'none';
    
    // Sembunyikan hasil verifikasi jika ada
    const resultContainer = document.getElementById('resultContainer');
    if (resultContainer) resultContainer.style.display = 'none';
    
    // Reset active nav link
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector('.nav-link[href="#home"]').classList.add('active');
}

// Logout Handler
function handleLogout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        currentUser = null;
        sessionStorage.removeItem('currentUser');
        updateUIForLoggedOutUser();
        alert('Anda telah keluar. Terima kasih!');
    }
}


// ===============================================
// 2. Modal Logic
// ===============================================

const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

function openLoginModal() {
    if (loginModal) loginModal.classList.add('active');
    showLoginFormInModal(); // Default: tampilkan form login
}

function closeLoginModal() {
    if (loginModal) loginModal.classList.remove('active');
}

function showLoginFormInModal() {
    if (loginForm) loginForm.style.display = 'block';
    if (registerForm) registerForm.style.display = 'none';
    document.getElementById('modalTitle').textContent = 'Masuk ke Sertif-Kilat';
    document.getElementById('modalSubtitle').textContent = 'Silakan masuk untuk mengakses fitur verifikasi';
}

function showRegisterFormInModal() {
    if (loginForm) loginForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'block';
    document.getElementById('modalTitle').textContent = 'Daftar Akun Baru';
    document.getElementById('modalSubtitle').textContent = 'Buat akun untuk mulai menggunakan Sertif-Kilat';
}

// Login Form Handler
function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const user = usersDatabase[email];
    
    if (!user) {
        alert('Email tidak terdaftar. Silakan daftar terlebih dahulu.');
        return;
    }
    
    if (user.password !== password) {
        alert('Password salah. Silakan coba lagi.');
        return;
    }
    
    // Login successful
    currentUser = { name: user.name, email: user.email };
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateUIForLoggedInUser();
    closeLoginModal();
    loginForm.reset();
    alert('Selamat datang, ' + currentUser.name + '! Anda berhasil masuk.');
}

// Register Form Handler
function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Validation
    if (password.length < 6) { alert('Password harus minimal 6 karakter.'); return; }
    if (password !== confirmPassword) { alert('Password dan konfirmasi password tidak cocok.'); return; }
    if (usersDatabase[email]) { alert('Email sudah terdaftar. Silakan gunakan email lain atau masuk.'); return; }
    
    // Register user
    usersDatabase[email] = { name: name, email: email, password: password };
    
    // Auto login after register
    currentUser = { name: name, email: email };
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateUIForLoggedInUser();
    closeLoginModal();
    registerForm.reset();
    alert('Pendaftaran berhasil! Selamat datang, ' + currentUser.name + '!');
}


// ===============================================
// 3. Verification & General Handlers
// ===============================================

function handleVerificationSubmit(e) {
    e.preventDefault();
    
    // Cek apakah user sudah login (redundansi untuk keamanan, tapi penting)
    if (!currentUser) {
        alert('Silakan masuk terlebih dahulu untuk menggunakan fitur verifikasi.');
        openLoginModal();
        return;
    }
    
    const productCode = document.getElementById('productCode').value.trim().toUpperCase();
    const product = productDatabase[productCode]; // Mengakses data dari data.js
    
    if (product) {
        displayResult(product, productCode); // Fungsi dari utils.js
    } else {
        alert('Nomor registrasi tidak ditemukan. Silakan coba lagi.\n\nContoh nomor yang valid:\n- BPOM-12345\n- HALAL-67890\n- BPOM-99999 (Expired)\n- HALAL-11111');
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim. Tim kami akan segera menghubungi Anda.');
    e.target.reset();
}

// Navigasi dengan smooth scroll
function handleNavScroll(e) {
    const link = e.currentTarget;
    const href = link.getAttribute('href');

    if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href;
        const targetSection = document.querySelector(targetId);

        // Akses ke Verifikasi (Protected)
        if (targetId === '#verifikasi' && !currentUser) {
            openLoginModal();
            return;
        }

        // Update active class
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // Find the specific link and make it active (since some links share the same href, e.g., in mobile menu)
        document.querySelector(`.nav-menu li a[href="${href}"]`).classList.add('active');


        // Close mobile menu
        const navMenu = document.getElementById('navMenu');
        if(navMenu) navMenu.classList.remove('active');

        // Smooth scroll
        if(targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

function handleMobileNavToggle() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Highlight active section on scroll
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    // Offset untuk memastikan navbar tidak menutupi
    const scrollPosition = window.scrollY + 100; 
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}


// ===============================================
// 4. Initialization (Event Listeners Setup)
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    // A. Attach Modal Event Listeners
    const closeModal = document.getElementById('closeModal');
    const showRegisterBtn = document.getElementById('showRegister');
    const showLoginBtn = document.getElementById('showLogin');

    if (closeModal) closeModal.addEventListener('click', closeLoginModal);
    if (loginModal) {
        // Close modal when clicking outside the content
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                closeLoginModal();
            }
        });
    }
    if (showRegisterBtn) showRegisterBtn.addEventListener('click', (e) => { e.preventDefault(); showRegisterFormInModal(); });
    if (showLoginBtn) showLoginBtn.addEventListener('click', (e) => { e.preventDefault(); showLoginFormInModal(); });

    // B. Attach Form Submit Handlers
    const verificationForm = document.getElementById('verificationForm');
    const contactForm = document.getElementById('contactForm');

    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
    if (registerForm) registerForm.addEventListener('submit', handleRegisterSubmit);
    if (verificationForm) verificationForm.addEventListener('submit', handleVerificationSubmit);
    if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);

    // C. Attach CTA & Navigation Handlers
    document.getElementById('heroCTA').addEventListener('click', () => {
        if (currentUser) {
            // Scroll ke bagian verifikasi jika sudah login
            document.getElementById('verifikasi').scrollIntoView({ behavior: 'smooth' });
        } else {
            // Tampilkan modal login jika belum login
            openLoginModal();
        }
    });
    document.getElementById('aboutCTA').addEventListener('click', openLoginModal);
    document.getElementById('overlayLoginBtn').addEventListener('click', openLoginModal);
    
    // Smooth scrolling for all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavScroll);
    });
    
    // D. Mobile Menu & Scroll Highlight
    handleMobileNavToggle();
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection(); // Run once on load to set initial active state
});

// Initialize on page load
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    checkLoginStatus(); // Cek status login saat halaman dimuat
});