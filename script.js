// ===== Mobile Navigation =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== Header Scroll Effect =====
const header = document.getElementById('header');
const floatingCta = document.getElementById('floatingCta');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 50;
    header.classList.toggle('scrolled', scrolled);

    // Show floating CTA after scrolling past hero
    const heroHeight = document.querySelector('.hero').offsetHeight;
    floatingCta.classList.toggle('visible', window.scrollY > heroHeight * 0.7);
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    });
}

// ===== Scroll Animations (Intersection Observer) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Trigger counter animation when hero stats are visible
            if (entry.target.classList.contains('hero-stats')) {
                animateCounters();
            }

            animateOnScroll.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in class to elements
const animateElements = document.querySelectorAll(
    '.service-card, .step-card, .feature, .contact-card, .about-card, .hero-stats, .section-header, .about-content, .contact-form-wrapper'
);

animateElements.forEach((el, index) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(index % 6) * 0.1}s`;
    animateOnScroll.observe(el);
});

// ===== WhatsApp Enquiry Form =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = new FormData(contactForm);
        const name = String(data.get('name') || '').trim();
        const phone = String(data.get('phone') || '').trim();
        const email = String(data.get('email') || '').trim();
        const service = contactForm.querySelector('#service');
        const serviceLabel = service && service.selectedOptions.length
            ? service.selectedOptions[0].text
            : 'Not specified';
        const message = String(data.get('message') || '').trim();

        const enquiry = [
            'Hello Scrap Collectors! I would like a scrap quote.',
            '',
            'Name: ' + name,
            'Phone: ' + phone,
            'Email: ' + (email || 'Not provided'),
            'Scrap category: ' + serviceLabel,
            'Details / approximate quantity: ' + (message || 'I will share details on WhatsApp.'),
            'Location: Hyderabad',
            '',
            'Please let me know the next steps.'
        ].join('\n');

        const whatsappUrl = 'https://wa.me/918522922143?text=' + encodeURIComponent(enquiry);
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

        if (formSuccess) {
            formSuccess.classList.add('show');
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Close nav on outside click =====
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target) && nav.classList.contains('active')) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== Phone number formatting (Indian format) =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) value = value.slice(0, 10);

        if (value.length > 5) {
            value = `${value.slice(0, 5)} ${value.slice(5)}`;
        }

        e.target.value = value;
    });
}
