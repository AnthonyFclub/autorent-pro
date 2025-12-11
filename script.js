// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

darkModeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
});

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Auto-advance slides every 5 seconds
setInterval(nextSlide, 5000);

// Manual slide navigation
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Account for fixed navbar
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Car selection from fleet
const rentButtons = document.querySelectorAll('.btn-rent');
const carSelect = document.getElementById('car');
const selectedCarDisplay = document.getElementById('selectedCar');
const dailyRateDisplay = document.getElementById('dailyRate');
const totalEstimateDisplay = document.getElementById('totalEstimate');
const daysInput = document.getElementById('days');
const advanceAmountInput = document.getElementById('advance_amount');
const advanceDisplay = document.getElementById('advanceDisplay');

const carPrices = {
    'Mercedes-Benz Clase S': 250,
    'BMW X5': 200,
    'Porsche 911 Convertible': 400,
    'Audi A8': 220,
    'Range Rover Sport': 280,
    'Tesla Model S': 300,
    'BMW Z4 Roadster': 180,
    'Lexus LS 500': 240
};

rentButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const carName = button.getAttribute('data-car');
        const carPrice = button.getAttribute('data-price');

        // Set the dropdown value
        carSelect.value = carName;

        // Update displays
        updateBookingSummary();

        // Scroll to booking section
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
});

// Update booking summary
function updateBookingSummary() {
    const selectedCar = carSelect.value;
    const days = parseInt(daysInput.value) || 1;
    const advanceAmount = parseFloat(advanceAmountInput.value) || 500;

    if (selectedCar && carPrices[selectedCar]) {
        const dailyRate = carPrices[selectedCar];
        const total = dailyRate * days;

        selectedCarDisplay.textContent = selectedCar;
        dailyRateDisplay.textContent = `$${dailyRate} USD`;
        totalEstimateDisplay.textContent = `$${total} USD`;
        advanceDisplay.textContent = `$${advanceAmount} USD`;
    } else {
        selectedCarDisplay.textContent = '-';
        dailyRateDisplay.textContent = '-';
        totalEstimateDisplay.textContent = '-';
        advanceDisplay.textContent = `$${advanceAmount} USD`;
    }
}

carSelect.addEventListener('change', updateBookingSummary);
daysInput.addEventListener('input', updateBookingSummary);
advanceAmountInput.addEventListener('input', updateBookingSummary);

/*
 * FORMSUBMIT EMAIL FORM
 * =====================
 * The booking form now uses FormSubmit.co for email delivery.
 * No JavaScript form submission handling needed - the form submits naturally to FormSubmit.
 * 
 * FormSubmit will:
 * 1. Send email to: marcoantonioposes@gmail.com (owner)
 * 2. Send auto-response to customer's email
 * 3. Redirect to: gracias.html (thank you page)
 * 
 * IMPORTANT: First submission requires email verification
 * - Check marcoantonioposes@gmail.com inbox
 * - Click verification link from FormSubmit
 * - After verification, all future submissions work automatically
 * 
 * To change email address:
 * - Edit index.html line 342: action="https://formsubmit.co/YOUR_EMAIL_HERE"
 */

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.service-card, .car-card, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
