document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.menu-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Loading Screen
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loading-screen');
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            document.body.style.overflow = 'auto'; // Enable scroll
        }, 1500); // 1.5s delay for effect
    });

    // Navigation Scroll Spy & Smooth Scroll
    const navLinks = document.querySelectorAll('.nav-link');

    // Smooth scroll for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const navHeight = document.querySelector('.sticky-nav').offsetHeight;

            window.scrollTo({
                top: targetSection.offsetTop - navHeight - 20,
                behavior: 'smooth'
            });
        });
    });

    // Active state on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const navHeight = document.querySelector('.sticky-nav').offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - navHeight - 100)) {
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

    // Add staggered animation delay to grid items
    const grids = document.querySelectorAll('.menu-items-grid');
    grids.forEach(grid => {
        const items = grid.querySelectorAll('.menu-item-card');
        items.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    });

    console.log('Mousl Insata Menu Loaded');
});
