document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initQuotesCarousel();
    initSparkles();
    initGallery();
    initScrollIndicator();
    initTeamPeekCards();
    initTeamCardModal();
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

function initTeamPeekCards() {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const grid = document.querySelector('.team-grid');
    if (!grid) return;

    const cards = grid.querySelectorAll('.team-card');
    if (cards.length === 0) return;

    grid.classList.add('peek-grid');

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const updatePeek = (card, clientX, clientY) => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + (rect.width / 2);
        const centerY = rect.top + (rect.height / 2);
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;

        const peekX = clamp((viewportCenterX - centerX) * 0.24, -120, 120);
        const peekY = clamp((viewportCenterY - centerY) * 0.16, -90, 90);

        const pointerX = typeof clientX === 'number' ? clientX : centerX;
        const pointerY = typeof clientY === 'number' ? clientY : centerY;
        const pointerOffsetX = ((pointerX - rect.left) / rect.width) - 0.5;
        const pointerOffsetY = ((pointerY - rect.top) / rect.height) - 0.5;

        const flipY = clamp(((viewportCenterX - centerX) / 55) + (pointerOffsetX * 6), -8, 8);
        const flipX = clamp(((centerY - viewportCenterY) / 130) - (pointerOffsetY * 4), -5, 5);

        card.style.setProperty('--peek-x', `${peekX}px`);
        card.style.setProperty('--peek-y', `${peekY}px`);
        card.style.setProperty('--flip-y', `${flipY}deg`);
        card.style.setProperty('--flip-x', `${flipX}deg`);
    };

    cards.forEach((card) => {
        card.addEventListener('mouseenter', (event) => {
            grid.classList.add('is-peeking');
            updatePeek(card, event.clientX, event.clientY);
        });

        card.addEventListener('mousemove', (event) => {
            updatePeek(card, event.clientX, event.clientY);
        });

        card.addEventListener('mouseleave', () => {
            card.style.removeProperty('--peek-x');
            card.style.removeProperty('--peek-y');
            card.style.removeProperty('--flip-y');
            card.style.removeProperty('--flip-x');

            requestAnimationFrame(() => {
                if (!grid.querySelector('.team-card:hover')) {
                    grid.classList.remove('is-peeking');
                }
            });
        });
    });

    grid.addEventListener('mouseleave', () => {
        grid.classList.remove('is-peeking');
    });

    window.addEventListener('resize', () => {
        const activeCard = grid.querySelector('.team-card:hover');
        if (activeCard) {
            updatePeek(activeCard);
        }
    });
}

function initTeamCardModal() {
    const overlay = document.getElementById('team-peek-overlay');
    const modal = overlay ? overlay.querySelector('.team-peek-modal') : null;
    const closeBtn = document.getElementById('team-peek-close');
    const image = document.getElementById('team-peek-image');
    const name = document.getElementById('team-peek-name');
    const role = document.getElementById('team-peek-role');
    const description = document.getElementById('team-peek-description');
    const cards = document.querySelectorAll('.team-card');
    let openMode = '';

    if (!overlay || !modal || !closeBtn || !image || !name || !role || !description || cards.length === 0) {
        return;
    }

    const closeOverlay = () => {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('team-peek-open');
        openMode = '';
    };

    const populateOverlay = (card) => {
        const detailImage = card.querySelector('.team-photo-detail');
        const title = card.querySelector('.team-info h3');
        const dept = card.querySelector('.team-dept');
        const message = card.querySelector('.team-message');

        image.src = detailImage ? detailImage.src : '';
        image.alt = detailImage ? detailImage.alt : '';
        name.textContent = title ? title.textContent.trim() : '';
        role.textContent = dept ? dept.textContent.trim() : '';
        description.textContent = message ? message.textContent.trim() : '';
    };

    const openOverlay = (card, mode = 'click') => {
        populateOverlay(card);
        openMode = mode;
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('team-peek-open');
    };

    cards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
            if (window.innerWidth > 1024) {
                openOverlay(card, 'hover');
            }
        });

        card.addEventListener('focus', () => {
            if (window.innerWidth > 1024) {
                openOverlay(card, 'hover');
            }
        });

        card.addEventListener('click', () => {
            openOverlay(card, 'click');
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openOverlay(card, 'click');
            }
        });
    });

    overlay.addEventListener('mouseenter', () => {
        if (openMode === 'hover') {
            overlay.classList.add('active');
        }
    });

    overlay.addEventListener('mouseleave', () => {
        if (openMode === 'hover') {
            closeOverlay();
        }
    });

    closeBtn.addEventListener('click', closeOverlay);

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closeOverlay();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lightbox = document.getElementById('lightbox');
        const teamOverlay = document.getElementById('team-peek-overlay');

        if (lightbox) {
            lightbox.classList.remove('active');
        }

        if (teamOverlay) {
            teamOverlay.classList.remove('active');
            teamOverlay.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('team-peek-open');
        }
    }
});

