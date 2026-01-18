// ===== DOM Elements =====
const container = document.querySelector('.container');
const slides = document.querySelectorAll('.slide');
const navDotsContainer = document.getElementById('navDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const particlesContainer = document.getElementById('particles');
const confettiContainer = document.getElementById('confetti');

let currentSlide = 0;
const totalSlides = slides.length;

// ===== Initialize =====
function init() {
    createNavDots();
    createParticles();
    setupIntersectionObserver();
    updateNavigation();
    animateNumbers();

    // Initial slide animation
    slides[0].classList.add('visible');

    // Event listeners
    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            goToSlide(currentSlide + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            goToSlide(currentSlide - 1);
        }
    });

    // Scroll detection
    container.addEventListener('scroll', handleScroll);
}

// ===== Create Navigation Dots =====
function createNavDots() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('nav-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        navDotsContainer.appendChild(dot);
    }
}

// ===== Create Particles =====
function createParticles() {
    const colors = ['#9B5DE5', '#F15BB5', '#FEE440', '#00BBF9', '#00F5D4'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (Math.random() * 6 + 4) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// ===== Intersection Observer for Slide Visibility =====
function setupIntersectionObserver() {
    const options = {
        root: container,
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const slideIndex = parseInt(entry.target.dataset.slide);
                currentSlide = slideIndex;
                updateNavigation();

                // Add visible class for animations
                entry.target.classList.add('visible');

                // Trigger number animations
                if (slideIndex === 2 || slideIndex === 5 || slideIndex === 8) {
                    animateNumbersInSlide(entry.target);
                }

                // Trigger confetti on last slide
                if (slideIndex === 10) {
                    setTimeout(createConfetti, 500);
                }
            }
        });
    }, options);

    slides.forEach(slide => observer.observe(slide));
}

// ===== Go to Specific Slide =====
function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;

    currentSlide = index;
    slides[index].scrollIntoView({ behavior: 'smooth' });
    updateNavigation();
}

// ===== Handle Scroll =====
function handleScroll() {
    const scrollPos = container.scrollTop;
    const windowHeight = window.innerHeight;

    slides.forEach((slide, index) => {
        const slideTop = slide.offsetTop;
        const slideCenter = slideTop + (slide.offsetHeight / 2);
        const viewportCenter = scrollPos + (windowHeight / 2);

        if (Math.abs(slideCenter - viewportCenter) < windowHeight / 2) {
            if (currentSlide !== index) {
                currentSlide = index;
                updateNavigation();
            }
        }
    });
}

// ===== Update Navigation States =====
function updateNavigation() {
    // Update dots
    document.querySelectorAll('.nav-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    // Update arrows
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
}

// ===== Animate Numbers =====
function animateNumbers() {
    const elements = document.querySelectorAll('[data-count]');

    elements.forEach(el => {
        el.dataset.animated = 'false';
    });
}

function animateNumbersInSlide(slide) {
    const elements = slide.querySelectorAll('[data-count]');

    elements.forEach(el => {
        if (el.dataset.animated === 'true') return;

        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);

            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                el.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(updateNumber);
        el.dataset.animated = 'true';
    });
}

// ===== Create Confetti =====
function createConfetti() {
    if (!confettiContainer) return;

    const colors = ['#9B5DE5', '#F15BB5', '#FEE440', '#00BBF9', '#00F5D4', '#FF6B9D'];
    const shapes = ['💜', '💕', '💗', '✨', '⭐', '🎉', '🥳'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti-piece');

        // Random between emoji or color piece
        if (Math.random() > 0.5) {
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
            confetti.style.width = 'auto';
            confetti.style.height = 'auto';
        } else {
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        }

        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 3) + 's';

        confettiContainer.appendChild(confetti);

        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, 8000);
    }
}

// ===== Touch/Swipe Support =====
let touchStartY = 0;
let touchEndY = 0;

container.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

container.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const threshold = 50;
    const diff = touchStartY - touchEndY;

    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            // Swipe up - next slide
            goToSlide(currentSlide + 1);
        } else {
            // Swipe down - previous slide
            goToSlide(currentSlide - 1);
        }
    }
}

// ===== Audio Toggle =====
const audioToggle = document.getElementById('audioToggle');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

// Set initial volume
if (bgMusic) {
    bgMusic.volume = 0.4;
}

audioToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    const soundOn = audioToggle.querySelector('.sound-on');
    const soundOff = audioToggle.querySelector('.sound-off');

    if (isPlaying) {
        // Play music
        if (bgMusic) {
            bgMusic.play().catch(e => console.log('Audio play failed:', e));
        }
        soundOn.style.display = 'none';
        soundOff.style.display = 'inline';
    } else {
        // Pause music
        if (bgMusic) {
            bgMusic.pause();
        }
        soundOn.style.display = 'inline';
        soundOff.style.display = 'none';
    }
});

// ===== Parallax Effect on Mouse Move =====
document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const moveX = (clientX - centerX) / 50;
    const moveY = (clientY - centerY) / 50;

    document.querySelectorAll('.slide-emoji').forEach(emoji => {
        emoji.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});

// ===== Initialize on DOM Ready =====
document.addEventListener('DOMContentLoaded', init);

// ===== Preload check =====
window.addEventListener('load', () => {
    // Remove any loading states
    document.body.classList.add('loaded');

    // Force first slide to be visible
    slides[0].classList.add('visible');
});
