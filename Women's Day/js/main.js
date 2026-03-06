document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initQuotesCarousel();
    initGallery();
    initScrollIndicator();
    initMobileMenu();
});

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }
}

function initMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (!mobileMenu) return;

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            const hamburger = document.getElementById('hamburger');
            if (hamburger) hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.history-item, .heroine-card, .team-card').forEach(el => {
        observer.observe(el);
    });
}

function initQuotesCarousel() {
    const slides = document.querySelectorAll('.quote-slide');
    const dots = document.querySelectorAll('.quotes-dots .dot');
    let currentQuote = 0;
    let autoplayInterval;

    if (slides.length === 0) return;

    function showQuote(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function nextQuote() {
        currentQuote = (currentQuote + 1) % slides.length;
        showQuote(currentQuote);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentQuote = index;
            showQuote(currentQuote);
            resetAutoplay();
        });
    });

    function startAutoplay() {
        autoplayInterval = setInterval(nextQuote, 5000);
    }

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    startAutoplay();
}

function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    let currentGalleryItem = null;

    if (!lightbox || galleryItems.length === 0) return;

    const defaultPlaceholders = [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600',
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600',
        'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600',
        'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600'
    ];

    galleryItems.forEach((item, index) => {
        if (defaultPlaceholders[index]) {
            item.style.backgroundImage = `url('${defaultPlaceholders[index]}')`;
            item.style.backgroundSize = 'cover';
            item.style.backgroundPosition = 'center';
            const placeholder = item.querySelector('.gallery-placeholder');
            if (placeholder) placeholder.style.display = 'none';
        }

        item.addEventListener('click', () => {
            currentGalleryItem = item;
            const bgImage = item.style.backgroundImage;
            if (bgImage && bgImage !== 'none') {
                const url = bgImage.replace(/url\(['"]?(.+?)['"]?\)/, '$1');
                lightboxImg.src = url;
                uploadBtn.textContent = 'Change Photo';
            } else {
                lightboxImg.src = '';
                uploadBtn.textContent = 'Upload Photo';
            }
            lightbox.classList.add('active');
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && currentGalleryItem) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    currentGalleryItem.style.backgroundImage = `url('${event.target.result}')`;
                    currentGalleryItem.style.backgroundSize = 'cover';
                    currentGalleryItem.style.backgroundPosition = 'center';
                    const placeholder = currentGalleryItem.querySelector('.gallery-placeholder');
                    if (placeholder) placeholder.style.display = 'none';
                    lightboxImg.src = event.target.result;
                    uploadBtn.textContent = 'Change Photo';
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const targetSection = document.getElementById('history') || document.getElementById('timeline');
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
        }
    }
});
