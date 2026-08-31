// --- Smooth Scrolling for Navigation Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        targetElement.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- Scroll Animation (Intersection Observer) ---
const reveals = document.querySelectorAll('.reveal');

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active'); 
        }
    });
}, {
    threshold: 0.15 
});

reveals.forEach(reveal => {
    scrollObserver.observe(reveal);
});

// =========================================
// --- CUSTOM CURSOR LOGIC ---
// =========================================
const cursorCircle = document.querySelector('.custom-cursor__circle');
const cursorPoint = document.querySelector('.custom-cursor__point');

// Fungsi agar kursor mengikuti pergerakan mouse
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Kursor titik tengah langsung mengikuti
    cursorPoint.style.left = `${mouseX}px`;
    cursorPoint.style.top = `${mouseY}px`;

    // Orbital luar mengikuti dengan sedikit gaya halus (smooth)
    requestAnimationFrame(() => {
        cursorCircle.style.left = `${mouseX}px`;
        cursorCircle.style.top = `${mouseY}px`;
    });
});

// Sembunyikan kursor kustom jika mouse keluar dari layar browser
document.addEventListener('mouseleave', () => {
    cursorCircle.style.opacity = '0';
    cursorPoint.style.opacity = '0';
});

// Munculkan kembali saat masuk ke layar browser
document.addEventListener('mouseenter', () => {
    cursorCircle.style.opacity = '1';
    cursorPoint.style.opacity = '1';
});
// --- Modal Lightbox Sertifikat ---
function openLightbox(imageSrc, captionText) {
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("modalImg");
    const caption = document.getElementById("modalCaption");
    
    modal.style.display = "flex";
    modalImg.src = imageSrc;
    caption.innerHTML = captionText;
}

function closeLightbox() {
    document.getElementById("certModal").style.display = "none";
}
// --- Modal Lightbox Otomatis ---
function openLightbox(element) {
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("modalImg");
    const caption = document.getElementById("modalCaption");
    
    // Mengambil URL gambar dan judul sertifikat secara otomatis dari kartu yang diklik
    const img = element.querySelector('.cert-img');
    const card = element.closest('.certificate-card');
    const title = card ? card.querySelector('h3').innerText : img.alt;
    
    modal.style.display = "flex";
    modalImg.src = img.src;
    caption.innerText = title;
}

function closeLightbox() {
    document.getElementById("certModal").style.display = "none";
}
// === JAVASCRIPT UNTUK BAT-SIGNAL EASTER EGG ===
document.addEventListener("DOMContentLoaded", function() {
    // 1. Targetkan tulisan logo "PORTFOLIO" di navbar
    const triggerElement = document.querySelector(".logo"); 
    
    // 2. Tentukan elemen overlay Bat-Signal
    const batOverlay = document.getElementById("bat-overlay");

    if (triggerElement && batOverlay) {
        triggerElement.addEventListener("click", function(event) {
            event.preventDefault(); 
            
            // Munculkan sinyal
            batOverlay.classList.add("bat-active");

            // Hilangkan setelah 3.5 detik
            setTimeout(function() {
                batOverlay.classList.remove("bat-active");
            }, 3500); 
        });
    }
});
// === JAVASCRIPT UNTUK SIMULASI NETWORK RADAR (DATANYA BERUBAH-UBAH) ===
document.addEventListener("DOMContentLoaded", function() {
    // 1. Tentukan elemen yang akan diubah datanya
    const pingValElement = document.getElementById("ping-val");
    const networkValElement = document.getElementById("network-val");

    // Data simulasi
    const networkStates = ["ANALYZING TRAFFIC", "PACKET ROUTING", "SECURE DATA FLOW", "FIREWALL MONITORING"];

    // Fungsi untuk memperbarui Ping (mengubah angka pign secara acak sedikit)
    function updatePing() {
        if (pingValElement) {
            // Menghasilkan angka ping acak antara 5ms - 19ms agar terlihat realistis (stabel)
            const randomPing = Math.floor(Math.random() * (20 - 5 + 1)) + 5;
            pingValElement.innerText = randomPing;
        }
    }

    // Fungsi untuk memperbarui status aktivitas Jaringan
    function updateNetworkState() {
        if (networkValElement) {
            // Memilih satu status acak dari array
            const randomIndex = Math.floor(Math.random() * networkStates.length);
            networkValElement.innerText = networkStates[randomIndex];
        }
    }

    // 2. Jalankan fungsi secara berkala (SetInterval)
    // Update Ping setiap 2 detik
    setInterval(updatePing, 2000);
    // Update Status Jaringan setiap 4 detik
    setInterval(updateNetworkState, 4000);
});