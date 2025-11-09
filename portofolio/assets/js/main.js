// ========================================
// AOS Initialization
// ========================================
AOS.init({
    duration: 1000,
    offset: 100,
    once: true,
    easing: 'ease-in-out'
});

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Navbar Background on Scroll
// ========================================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(245, 245, 245, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(245, 245, 245, 0.95)';
        navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.05)';
    }
});

// ========================================
// Contact Form WhatsApp Integration
// ========================================
// CONFIGURATION: Update WhatsApp number here (format: 628XXXXXXXXXX tanpa +)
// Contoh: 6281234567890
const WHATSAPP_NUMBER = '628XXXXXXXXXX'; // UPDATE INI!

// Update WhatsApp link in HTML (both contact form and direct link)
document.addEventListener('DOMContentLoaded', function() {
    const whatsappLink = document.getElementById('whatsappLink');
    if (whatsappLink && WHATSAPP_NUMBER !== '628XXXXXXXXXX') {
        whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    }
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Create WhatsApp message
    const whatsappMessage = `Halo Bayu, saya ${name} (${email}). ${message}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    this.reset();
    
    // Show success message
    alert('Terima kasih! Anda akan diarahkan ke WhatsApp.');
});

// ========================================
// Progress Bar Animation on Scroll
// ========================================
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.progress-bar');
            if (progressBar) {
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item').forEach(item => {
    observer.observe(item);
});

// ========================================
// Security Features - Disable Right Click & Dev Tools
// ========================================
// Disable right click
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    alert('Akses dibatasi demi privasi portofolio 💻');
    return false;
});

// Disable F12, Ctrl+Shift+I, Ctrl+U, Ctrl+Shift+J
document.addEventListener('keydown', function(e) {
    // F12
    if (e.keyCode === 123) {
        e.preventDefault();
        alert('Akses dibatasi demi privasi portofolio 💻');
        return false;
    }
    
    // Ctrl+Shift+I (DevTools)
    if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
        e.preventDefault();
        alert('Akses dibatasi demi privasi portofolio 💻');
        return false;
    }
    
    // Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
        e.preventDefault();
        alert('Akses dibatasi demi privasi portofolio 💻');
        return false;
    }
    
    // Ctrl+U (View Source)
    if (e.ctrlKey && e.keyCode === 85) {
        e.preventDefault();
        alert('Akses dibatasi demi privasi portofolio 💻');
        return false;
    }
    
    // Ctrl+Shift+C (Inspect Element)
    if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
        e.preventDefault();
        alert('Akses dibatasi demi privasi portofolio 💻');
        return false;
    }
});

// Disable text selection (optional - can be removed if needed)
document.addEventListener('selectstart', function(e) {
    e.preventDefault();
    return false;
});

// Disable drag
document.addEventListener('dragstart', function(e) {
    e.preventDefault();
    return false;
});

// ========================================
// Parallax Effect for Hero Section
// ========================================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ========================================
// Active Nav Link on Scroll
// ========================================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// Testimonial Carousel Auto Play
// ========================================
const testimonialCarousel = document.querySelector('#testimonialCarousel');
if (testimonialCarousel) {
    const carousel = new bootstrap.Carousel(testimonialCarousel, {
        interval: 5000,
        wrap: true
    });
}

// ========================================
// Lazy Loading for Images
// ========================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ========================================
// Console Message
// ========================================
console.log('%c👋 Halo! Tertarik dengan kode ini?', 'color: #B0C4DE; font-size: 20px; font-weight: bold;');
console.log('%cHubungi saya di Instagram: @bayutirta atau WhatsApp untuk kolaborasi!', 'color: #202020; font-size: 14px;');

