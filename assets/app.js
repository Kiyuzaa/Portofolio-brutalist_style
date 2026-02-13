document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements - Defensive check
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuCloseBtn = document.getElementById('menuCloseBtn'); // Button inside the panel

    if (!menuBtn || !mobileMenu) return; // Exit if vital elements missing

    const navLinks = mobileMenu.querySelectorAll('a');

    // State
    let isMenuOpen = false;

    // Functions
    function openMenu() {
        isMenuOpen = true;
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        menuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Lock Body Scroll
    }

    function closeMenu() {
        isMenuOpen = false;
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // Unlock Body Scroll
    }

    // Event Listeners
    menuBtn.addEventListener('click', () => {
        if (isMenuOpen) closeMenu();
        else openMenu();
    });

    if (menuCloseBtn) {
        menuCloseBtn.addEventListener('click', closeMenu);
    }

    // Close on Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close on ESC Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen) {
            closeMenu();
        }
    });

    // Close on Resize (if moving to desktop)
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && isMenuOpen) {
            closeMenu();
        }
    });

    // Close on Click Outside or Overlay Click (Optional/Safety)
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            closeMenu();
        }
    });

    // Handle Browser Cache / Back Button restore
    window.addEventListener('pageshow', (event) => {
        if (event.persisted && isMenuOpen) {
            closeMenu();
        }
    });

    // --- Editorial Scroll Reveal (Optional but keep for app consistency) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));
});
