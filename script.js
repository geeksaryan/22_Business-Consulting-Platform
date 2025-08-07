document.addEventListener('DOMContentLoaded', function() {

    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 500);
    });

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close mobile nav on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate offset considering fixed header height
                const headerOffset = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Testimonial Slider
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;

    function createDots() {
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    function updateDots() {
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
        updateDots();
    }

    function goToSlide(index) {
        currentSlide = index;
        showSlide(currentSlide);
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    createDots();
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    let slideInterval = setInterval(nextSlide, 5000);
    const sliderContainer = document.querySelector('.testimonial-slider-container');
    sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
    sliderContainer.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));

    // Stats Counter Animation
    const statsSection = document.querySelector('#about .stats');
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateStats(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    const duration = 2000;
                    let start = 0;
                    const increment = target / (duration / 16);
                    let current = start;

                    const timer = setInterval(() => {
                        current += increment;
                        let displayValue = Math.floor(current);
                        if (current >= target) {
                            displayValue = target;
                            clearInterval(timer);
                        }
                        if (stat.getAttribute('data-count') === '98') { // Specific for success rate
                            stat.textContent = `${displayValue}%`;
                        } else {
                            stat.textContent = displayValue;
                        }
                    }, 16);
                });
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }

    const statsObserver = new IntersectionObserver(animateStats, { threshold: 0.5 });
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Scroll Reveal Animation (for elements with class 'reveal')
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, { threshold: 0.1 }); // Trigger when 10% of the element is visible

    revealElements.forEach(el => revealObserver.observe(el));

    // Form Submission (Contact Form)
    const contactForm = document.querySelector('.contact-form');
    const formMessage = document.querySelector('.form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission

            // Basic validation (can be expanded)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !message) {
                formMessage.textContent = 'Please fill in all required fields.';
                formMessage.style.color = 'red';
                return;
            }

            // Simulate form submission (replace with actual AJAX/fetch call to your backend)
            formMessage.textContent = 'Sending message...';
            formMessage.style.color = 'orange';

            setTimeout(() => {
                formMessage.textContent = 'Thank you for your message! We will get back to you shortly.';
                formMessage.style.color = 'green';
                this.reset(); // Clear the form
            }, 2000); // Simulate network delay
        });
    }

    // Form Submission (Newsletter Form)
    const newsletterForm = document.querySelector('.newsletter-form');
    // Assuming you'd have a .newsletter-message div in HTML if you want a specific message for this form
    const newsletterMessage = document.createElement('div'); // Create dynamically if not present
    newsletterMessage.classList.add('newsletter-message');
    if (newsletterForm) {
        newsletterForm.parentNode.insertBefore(newsletterMessage, newsletterForm.nextSibling); // Insert after form

        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = this.querySelector('input[type="email"]').value;
            if (!email) {
                newsletterMessage.textContent = 'Please enter your email address.';
                newsletterMessage.style.color = 'red';
                return;
            }

            newsletterMessage.textContent = 'Subscribing...';
            newsletterMessage.style.color = 'orange';

            setTimeout(() => {
                newsletterMessage.textContent = 'Thank you for subscribing to our newsletter!';
                newsletterMessage.style.color = 'green';
                this.reset();
            }, 1500);
        });
    }
});
