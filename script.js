document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const closeMenu = document.querySelector('.close-menu');
    const navLinks = document.querySelector('.nav-links');
    const toTopBtn = document.getElementById('to-top');
    const refreshBtn = document.getElementById('refresh-cache');
    const copyBtns = document.querySelectorAll('.copy-btn');

    // Mobile Menu Toggle
    hamburger.addEventListener('click', function() {
        navLinks.classList.add('active');
        hamburger.style.display = 'none';
        closeMenu.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', function() {
        navLinks.classList.remove('active');
        hamburger.style.display = 'flex';
        closeMenu.style.display = 'none';
        document.body.style.overflow = '';
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.style.display = 'flex';
            closeMenu.style.display = 'none';
            document.body.style.overflow = '';
        });
    });

    // To Top Button - Show on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            toTopBtn.classList.add('visible');
        } else {
            toTopBtn.classList.remove('visible');
        }
    });

    // To Top - Smooth scroll
    toTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Refresh without cache
    refreshBtn.addEventListener('click', function() {
        const timestamp = new Date().getTime();
        const url = new URL(window.location.href);
        url.searchParams.set('t', timestamp);
        window.location.href = url.toString();
    });

    // Copy to clipboard functionality
    copyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const codeId = this.getAttribute('data-code');
            const codeElement = document.getElementById(codeId);
            
            if (codeElement) {
                const text = codeElement.textContent;
                navigator.clipboard.writeText(text).then(function() {
                    const originalText = btn.textContent;
                    btn.textContent = 'Copiado!';
                    btn.style.background = 'var(--accent-green)';
                    btn.style.color = 'var(--bg-primary)';
                    
                    setTimeout(function() {
                        btn.textContent = originalText;
                        btn.style.background = '';
                        btn.style.color = '';
                    }, 2000);
                }).catch(function(err) {
                    console.error('Error al copiar:', err);
                });
            }
        });
    });

    // Generic Tab System - Multiple instances support
    document.querySelectorAll('.config-tabs, .error-tabs').forEach(tabContainer => {
        const tabs = tabContainer.querySelectorAll('.tab-btn');
        const parentSection = tabContainer.closest('.section');
        
        if (parentSection) {
            const contents = parentSection.querySelectorAll('.tab-content');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    const targetTab = this.getAttribute('data-tab');
                    
                    tabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    contents.forEach(content => {
                        content.classList.remove('active');
                        if (content.id === targetTab) {
                            content.classList.add('active');
                        }
                    });
                });
            });
        }
    });

    // Accordion for Errors
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Smooth scroll for anchor links (fallback for older browsers)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Add animation on scroll for cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.info-card, .use-case-card, .pros-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Typewriter effect for hero title
    const heroTitle = document.querySelector('.typing-effect');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
});