document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation ---
    const menuToggle     = document.querySelector('.menu-toggle');
    const mobileNavMenu  = document.querySelector('.mobile-nav-menu');
    const mobileOverlay  = document.querySelector('.mobile-nav-overlay');
    const closeBtn       = document.querySelector('.close-btn');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links .mobile-nav-link');

    function openMobileNav() {
        mobileNavMenu.classList.add('active');
        mobileOverlay.classList.add('active');
    }

    function closeMobileNav() {
        mobileNavMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
    }

    if (menuToggle)  menuToggle.addEventListener('click', openMobileNav);
    if (closeBtn)    closeBtn.addEventListener('click', closeMobileNav);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileNav);

    mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Typing Effect ---
    const roleEl = document.getElementById('role-typing-text');
    const roles  = [
        "Backend Developer",
        "Cloud Architect",
        "Full Stack Development",
        "Cloud Engineer",
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeRoles() {
        if (!roleEl) return;
        const current = roles[roleIndex];
        const cursor  = document.querySelector('.cursor');

        if (isDeleting) {
            charIndex--;
            roleEl.textContent = current.substring(0, charIndex);
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex  = (roleIndex + 1) % roles.length;
                setTimeout(typeRoles, 400);
                return;
            }
            setTimeout(typeRoles, 50);
        } else {
            charIndex++;
            roleEl.textContent = current.substring(0, charIndex);
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(typeRoles, 1800);
                return;
            }
            setTimeout(typeRoles, 100);
        }

        if (cursor) {
            const paused = charIndex === 0 || charIndex === current.length;
            cursor.style.animation = paused ? 'blink 1s step-end infinite' : 'none';
            cursor.style.opacity   = paused ? '' : '1';
        }
    }

    if (roleEl) typeRoles();

    // --- Active Nav Link on Scroll ---
    const sections      = document.querySelectorAll('section[id]');
    const desktopLinks  = document.querySelectorAll('.nav-links .nav-link');

    function setActiveLink() {
        let active = 'home';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 100) {
                active = section.id;
            }
        });

        desktopLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === active);
        });
        mobileNavLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === active);
        });
    }

    setActiveLink();
    window.addEventListener('scroll', setActiveLink, { passive: true });

    // --- Projects Expand / Collapse ---
    const expandBtn = document.getElementById('projectsExpandBtn');
    const morePanel = document.getElementById('projectsMore');

    if (expandBtn && morePanel) {
        expandBtn.addEventListener('click', () => {
            const isExpanded = expandBtn.classList.toggle('expanded');
            expandBtn.querySelector('.btn-label').textContent = isExpanded ? 'Show Less' : 'More Projects';

            if (isExpanded) {
                morePanel.style.height     = morePanel.scrollHeight + 'px';
                morePanel.style.opacity    = '1';
                morePanel.style.marginTop  = '16px';
            } else {
                morePanel.style.height     = morePanel.scrollHeight + 'px';
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    morePanel.style.height    = '0';
                    morePanel.style.opacity   = '0';
                    morePanel.style.marginTop = '0';
                }));
            }
        });
    }

});
