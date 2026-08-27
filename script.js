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