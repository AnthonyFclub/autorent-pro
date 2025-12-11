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
const carModelSelect = document.getElementById('carModel');
const selectedCarDisplay = document.getElementById('selectedCar');
const dailyRateDisplay = document.getElementById('dailyRate');
const totalEstimateDisplay = document.getElementById('totalEstimate');
const rentalDaysInput = document.getElementById('rentalDays');
const advanceAmountInput = document.getElementById('advanceAmount');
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
        carModelSelect.value = carName;
        
        // Update displays
        updateBookingSummary();
        
        // Scroll to booking section
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
});

// Update booking summary
function updateBookingSummary() {
    const selectedCar = carModelSelect.value;
    const days = parseInt(rentalDaysInput.value) || 1;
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

carModelSelect.addEventListener('change', updateBookingSummary);
rentalDaysInput.addEventListener('input', updateBookingSummary);
advanceAmountInput.addEventListener('input', updateBookingSummary);

// Mercado Pago Integration
const bookingForm = document.getElementById('bookingForm');
const payButton = document.getElementById('payButton');
const testModeCheckbox = document.getElementById('testMode');

// Initialize Mercado Pago
// Note: Replace 'YOUR_PUBLIC_KEY_HERE' with your actual public key
const mp = new MercadoPago('YOUR_PUBLIC_KEY_HERE', {
    locale: 'es-AR'
});

bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }
    
    // Get form data
    const formData = {
        customerName: document.getElementById('customerName').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerPhone: document.getElementById('customerPhone').value,
        carModel: document.getElementById('carModel').value,
        rentalDays: parseInt(document.getElementById('rentalDays').value),
        advanceAmount: parseFloat(document.getElementById('advanceAmount').value),
        testMode: document.getElementById('testMode').checked
    };
    
    // Validate minimum amount
    if (formData.advanceAmount < 100) {
        alert('El monto mínimo de anticipo es $100 USD');
        return;
    }
    
    // Disable button and show loading state
    payButton.disabled = true;
    payButton.innerHTML = `
        <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" opacity="0.25"/>
            <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" opacity="0.75"/>
        </svg>
        Procesando...
    `;
    
    try {
        // Create preference
        const preference = await createPreference(formData);
        
        if (preference && preference.id) {
            // Redirect to Mercado Pago checkout
            if (formData.testMode) {
                // In test mode, show success modal directly
                console.log('Test mode - Preference created:', preference);
                showSuccessModal();
                resetForm();
            } else {
                // In production mode, redirect to Mercado Pago
                window.location.href = preference.init_point;
            }
        } else {
            throw new Error('No se pudo crear la preferencia de pago');
        }
    } catch (error) {
        console.error('Error al procesar el pago:', error);
        alert('Hubo un error al procesar el pago. Por favor, inténtalo de nuevo o contáctanos por WhatsApp.');
    } finally {
        // Re-enable button
        payButton.disabled = false;
        payButton.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                <path fill-rule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clip-rule="evenodd"/>
            </svg>
            Pagar Anticipo
        `;
    }
});

// Create Mercado Pago preference
async function createPreference(formData) {
    // This is a mock function. In production, you would call your backend API
    // Your backend should create the preference and return it
    
    // Example backend endpoint:
    // POST /api/create-preference
    
    try {
        const response = await fetch('/api/create-preference', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                items: [
                    {
                        title: `Anticipo Alquiler - ${formData.carModel}`,
                        description: `Anticipo para alquiler de ${formData.carModel} por ${formData.rentalDays} día(s)`,
                        quantity: 1,
                        unit_price: formData.advanceAmount,
                        currency_id: 'USD'
                    }
                ],
                payer: {
                    name: formData.customerName,
                    email: formData.customerEmail,
                    phone: {
                        number: formData.customerPhone
                    }
                },
                back_urls: {
                    success: window.location.origin + '/success.html',
                    failure: window.location.origin + '/failure.html',
                    pending: window.location.origin + '/pending.html'
                },
                auto_return: 'approved',
                notification_url: window.location.origin + '/api/webhook',
                metadata: {
                    customer_name: formData.customerName,
                    customer_email: formData.customerEmail,
                    customer_phone: formData.customerPhone,
                    car_model: formData.carModel,
                    rental_days: formData.rentalDays
                }
            })
        });
        
        if (!response.ok) {
            throw new Error('Error al crear la preferencia');
        }
        
        return await response.json();
    } catch (error) {
        // If backend is not available (for demo purposes), return mock data
        console.warn('Backend not available, using mock data for demo');
        
        // In test mode, return mock preference
        if (formData.testMode) {
            return {
                id: 'mock-preference-' + Date.now(),
                init_point: '#',
                sandbox_init_point: '#'
            };
        }
        
        throw error;
    }
}

// Show success modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Reset form
function resetForm() {
    bookingForm.reset();
    updateBookingSummary();
}

// Close modal when clicking outside
document.getElementById('successModal').addEventListener('click', (e) => {
    if (e.target.id === 'successModal') {
        closeModal();
    }
});

// Handle URL parameters for payment success/failure
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const paymentStatus = urlParams.get('status');
    const paymentId = urlParams.get('payment_id');
    
    if (paymentStatus === 'approved' && paymentId) {
        showSuccessModal();
        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
    } else if (paymentStatus === 'failure') {
        alert('El pago no pudo ser procesado. Por favor, inténtalo de nuevo.');
        window.history.replaceState({}, document.title, window.location.pathname);
    } else if (paymentStatus === 'pending') {
        alert('Tu pago está pendiente de confirmación. Te notificaremos cuando se complete.');
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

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

// Add spinning animation to loading spinner
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .animate-spin {
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(style);
