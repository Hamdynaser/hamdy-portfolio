document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Theme Toggle (Dark/Light Mode)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or use default dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        if (theme === 'dark') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    /* ==========================================================================
       Sticky Navbar & Active Link Highlighting
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       Fade-in Animation on Scroll (Intersection Observer)
       ========================================================================== */
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    /* ==========================================================================
       Back to Top Button
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       Contact Form Submission (Prevent Default)
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would handle the form submission here (e.g., using fetch API)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
            submitBtn.style.backgroundColor = '#10b981'; // Success green
            submitBtn.style.color = '#fff';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.color = '';
            }, 4000);
            window.addEventListener("load", function () {
                const nav = document.querySelector(".nav-container") || document.querySelector(".navbar") || document.body;

                const langBtn = document.createElement("button");
                langBtn.textContent = "AR";
                langBtn.id = "langBtn";
                langBtn.style.cssText = `
    position: fixed;
    top: 90px;
    right: 25px;
    z-index: 99999;
    padding: 10px 18px;
    border-radius: 30px;
    border: none;
    background: #0ea5e9;
    color: white;
    font-weight: 700;
    cursor: pointer;
  `;

                document.body.appendChild(langBtn);

                let arabic = false;

                langBtn.onclick = function () {
                    arabic = !arabic;

                    document.documentElement.dir = arabic ? "rtl" : "ltr";
                    document.documentElement.lang = arabic ? "ar" : "en";
                    langBtn.textContent = arabic ? "EN" : "AR";

                    document.body.style.fontFamily = arabic
                        ? "Tahoma, Arial, sans-serif"
                        : "Inter, Poppins, Arial, sans-serif";

                    const map = {
                        "Profile": "الملف التعريفي",
                        "Expertise": "الخبرات",
                        "Experience": "الخبرة العملية",
                        "Programs": "البرامج",
                        "Contact": "التواصل",
                        "Executive Profile": "الملف التنفيذي",
                        "Professional Highlights": "أبرز الإنجازات المهنية",
                        "Core Expertise": "مجالات الخبرة",
                        "Professional Experience": "الخبرة المهنية",
                        "Training Programs Portfolio": "محفظة البرامج التدريبية",
                        "Professional Services": "الخدمات المهنية",
                        "Professional Philosophy": "الفلسفة المهنية"
                    };

                    document.querySelectorAll("h1,h2,h3,a,p,button,span").forEach(el => {
                        const text = el.textContent.trim();

                        if (!el.dataset.en) el.dataset.en = text;

                        if (arabic && map[el.dataset.en]) {
                            el.textContent = map[el.dataset.en];
                        } else if (!arabic) {
                            el.textContent = el.dataset.en;
                        }
                    });
                };
            });