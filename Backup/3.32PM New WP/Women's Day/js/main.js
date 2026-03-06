document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initQuotesCarousel();
    initSparkles();
    initGallery();
    initScrollIndicator();
    initTeamFlipCards();
});

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navDots = document.querySelectorAll('.nav-dots a');
    const sections = document.querySelectorAll('.section');

    if (!navbar && navDots.length === 0) return;

    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        if (navDots.length > 0) {
            navDots.forEach(dot => {
                dot.classList.remove('active');
                if (dot.getAttribute('href') === `#${current}`) {
                    dot.classList.add('active');
                }
            });
        }
    });

    if (navDots.length > 0) {
        navDots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = dot.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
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
                
                if (entry.target.classList.contains('history-item')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.history-item, .heroine-card, .team-card, .fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

function initQuotesCarousel() {
    const quotes = document.querySelectorAll('.quote-card');
    const dots = document.querySelectorAll('.quotes-dots .dot');
    let currentQuote = 0;
    let autoplayInterval;

    function showQuote(index) {
        quotes.forEach((quote, i) => {
            quote.classList.remove('active');
            if (i === index) {
                quote.classList.add('active');
            }
        });

        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });
    }

    function nextQuote() {
        currentQuote = (currentQuote + 1) % quotes.length;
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

function initSparkles() {
    const sparklesContainer = document.getElementById('sparkles');
    if (!sparklesContainer) return;

    const sparkleCount = 50;

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparkle.style.animationDuration = `${1.5 + Math.random() * 1.5}s`;
        sparklesContainer.appendChild(sparkle);
    }
}

function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    let currentGalleryItem = null;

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
            item.querySelector('.gallery-placeholder').style.display = 'none';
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

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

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
                currentGalleryItem.querySelector('.gallery-placeholder').style.display = 'none';
                lightboxImg.src = event.target.result;
                uploadBtn.textContent = 'Change Photo';
            };
            reader.readAsDataURL(file);
        }
    });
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

function initTeamFlipCards() {
    const grid = document.querySelector('.team-grid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.team-card'));
    if (cards.length === 0) return;

    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let activeCard = null;

    const canAnimate = () => supportsHover.matches;

    const clearActive = () => {
        if (!activeCard) return;
        activeCard.classList.remove('is-active');
        activeCard = null;
        grid.classList.remove('has-active');
    };

    const setActive = (card) => {
        if (!canAnimate()) return;
        if (activeCard === card) return;

        activeCard = card;
        cards.forEach((item) => item.classList.toggle('is-active', item === card));
        grid.classList.add('has-active');
    };

    cards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
            setActive(card);
        });

        card.addEventListener('mouseleave', (event) => {
            const nextTarget = event.relatedTarget;
            if (nextTarget instanceof Node && card.contains(nextTarget)) return;

            requestAnimationFrame(() => {
                if (card.matches(':hover')) return;
                if (activeCard === card) {
                    clearActive();
                }
            });
        });
    });

    grid.addEventListener('mouseleave', () => {
        clearActive();
    });

    const syncMode = () => {
        if (!canAnimate()) {
            clearActive();
        }
    };

    const watchMedia = (query, handler) => {
        if (typeof query.addEventListener === 'function') {
            query.addEventListener('change', handler);
        } else if (typeof query.addListener === 'function') {
            query.addListener(handler);
        }
    };

    watchMedia(supportsHover, syncMode);
    window.addEventListener('blur', clearActive);
    window.addEventListener('scroll', () => {
        if (activeCard && !activeCard.matches(':hover')) {
            clearActive();
        }
    }, { passive: true });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('lightbox').classList.remove('active');
    }
});

