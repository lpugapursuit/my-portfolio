// Enhanced Portfolio Website Functionality

document.addEventListener('DOMContentLoaded', function() {
    
    // Custom Cursor
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor follow
    function animateCursor() {
        const speed = 0.15;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .grid-item, .nav-link');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });

    // Cursor click effect
    document.addEventListener('mousedown', () => {
        cursor.classList.add('click');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('click');
    });

    // Mobile Menu Functionality
    const mobileMenuToggle = document.createElement('div');
    mobileMenuToggle.classList.add('mobile-menu-toggle', 'md:hidden', 'cursor-none');
    mobileMenuToggle.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    const mobileMenuContainer = document.querySelector('header .md\\:hidden');
    if (mobileMenuContainer) {
        mobileMenuContainer.appendChild(mobileMenuToggle);
    }

    // Create mobile menu
    const mobileMenu = document.createElement('div');
    mobileMenu.classList.add('mobile-menu');
    mobileMenu.innerHTML = `
        <div class="flex flex-col items-center justify-center h-full space-y-8">
            <a href="#work" class="text-2xl font-medium text-white hover:text-red-400 transition-colors mobile-menu-link">Work</a>
            <a href="#about" class="text-2xl font-medium text-white hover:text-red-400 transition-colors mobile-menu-link">About</a>
            <a href="#contact" class="text-2xl font-medium text-white hover:text-red-400 transition-colors mobile-menu-link">Contact</a>
        </div>
    `;
    document.body.appendChild(mobileMenu);

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close mobile menu when clicking on links
    document.querySelectorAll('.mobile-menu-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements that should animate
    const animatedElements = document.querySelectorAll('.grid-item, #about > div, #contact > div');
    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });

    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-bg');
    if (heroSection) {
        heroSection.classList.add('hero-parallax');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < window.innerHeight) {
                heroSection.style.transform = `translate3d(0, ${rate}px, 0)`;
            }
        });
    }

    // Text reveal animation for main heading
    const mainHeading = document.querySelector('h1');
    if (mainHeading) {
        mainHeading.classList.add('text-reveal');
        const text = mainHeading.textContent;
        const words = text.split(' ');
        
        mainHeading.innerHTML = words.map(word => 
            `<span class="line" style="display: inline-block;">${word}&nbsp;</span>`
        ).join('');
        
        // Trigger animation after a delay
        setTimeout(() => {
            mainHeading.classList.add('visible');
        }, 500);
    }

    // Enhanced grid item interactions
    document.querySelectorAll('.grid-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // Video container enhancements
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer) {
        const iframe = videoContainer.querySelector('iframe');
        
        videoContainer.addEventListener('mouseenter', () => {
            iframe.style.filter = 'brightness(1.1)';
        });
        
        videoContainer.addEventListener('mouseleave', () => {
            iframe.style.filter = 'brightness(1)';
        });
    }

    // Header scroll effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
                header.style.backdropFilter = 'blur(20px)';
            } else {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
                header.style.backdropFilter = 'blur(10px)';
            }
        });
    }

    // Add glitch effect to logo
    const logo = document.querySelector('header a');
    if (logo) {
        logo.classList.add('glitch');
    }

    // Enhanced contact button
    const contactButton = document.querySelector('a[href^="mailto"]');
    if (contactButton) {
        contactButton.classList.add('btn-primary');
        
        contactButton.addEventListener('click', () => {
            // Add a subtle animation when clicked
            contactButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                contactButton.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Performance optimization - disable animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
        document.body.style.setProperty('--animation-duration', '0s');
    }

    // Disable custom cursor on touch devices
    if ('ontouchstart' in window) {
        cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

});

// Utility function for debouncing
function debounce(func, wait, immediate) {
    var timeout;
    return function() {
        var context = this, args = arguments;
        var later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    // Any scroll-based calculations go here
}, 10);