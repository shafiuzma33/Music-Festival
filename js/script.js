// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    console.log('Hamburger clicked!');
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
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

// Schedule Tab Functionality
const tabButtons = document.querySelectorAll('.tab-button');
const daySchedules = document.querySelectorAll('.day-schedule');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all tabs and schedules
        tabButtons.forEach(btn => btn.classList.remove('active'));
        daySchedules.forEach(schedule => schedule.classList.remove('active'));
        
        // Add active class to clicked tab
        button.classList.add('active');
        
        // Show corresponding schedule
        const targetDay = button.getAttribute('data-day');
        document.getElementById(targetDay).classList.add('active');
    });
});

// Ticket Purchase Functionality
const ticketButtons = document.querySelectorAll('.ticket-btn');

ticketButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get ticket type from parent card
        const ticketCard = this.closest('.ticket-card');
        const ticketType = ticketCard.querySelector('h3').textContent;
        const ticketPrice = ticketCard.querySelector('.price').textContent;
        
        // Simple alert for demo purposes
        alert(`Thank you for your interest in the ${ticketType} ticket (${ticketPrice})!\n\nIn a real application, this would redirect to a secure payment processor.`);
        
        // Add button animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Intersection Observer for Animations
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

// Add animation classes to elements when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to artist cards
    const artistCards = document.querySelectorAll('.artist-card');
    artistCards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Add fade-in animation to ticket cards
    const ticketCards = document.querySelectorAll('.ticket-card');
    ticketCards.forEach((card, index) => {
        card.classList.add('scale-in');
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Add fade-in animation to schedule slots
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach((slot, index) => {
        slot.classList.add('fade-in');
        slot.style.animationDelay = `${index * 0.1}s`;
        observer.observe(slot);
    });
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.transform = `translateY(${scrolled * -0.2}px)`;
    }
});

// Dynamic Year Update
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
    }
});

// Artist Card Hover Effects
document.querySelectorAll('.artist-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotateY(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateY(0deg)';
    });
});

// Time Slot Click Animation
document.querySelectorAll('.time-slot').forEach(slot => {
    slot.addEventListener('click', function() {
        // Remove active class from all slots
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('slot-active'));
        
        // Add active class to clicked slot
        this.classList.add('slot-active');
        
        // Add CSS for active slot
        if (!document.querySelector('#dynamic-styles')) {
            const style = document.createElement('style');
            style.id = 'dynamic-styles';
            style.textContent = `
                .slot-active {
                    background: linear-gradient(135deg, #ff6b35, #f7931e) !important;
                    color: white !important;
                    transform: translateX(10px) scale(1.02) !important;
                    border-left-color: white !important;
                }
                .slot-active .time,
                .slot-active .artist,
                .slot-active .stage {
                    color: white !important;
                }
            `;
            document.head.appendChild(style);
        }
    });
});

// Form Validation for Contact (if added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Countdown Timer (can be used for ticket sales or event date)
function countdown(targetDate) {
    const target = new Date(targetDate).getTime();
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = target - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update countdown display if element exists
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
        
        if (distance < 0) {
            clearInterval(timer);
            if (countdownElement) {
                countdownElement.innerHTML = "Festival Started!";
            }
        }
    }, 1000);
}

// Initialize countdown for July 15, 2025
countdown('July 15, 2025 12:00:00');

// Search Functionality (for future enhancement)
function searchArtists(query) {
    const artists = document.querySelectorAll('.artist-card h3');
    artists.forEach(artist => {
        const card = artist.closest('.artist-card');
        if (artist.textContent.toLowerCase().includes(query.toLowerCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = query ? 'none' : 'block';
        }
    });
}

// Local Storage for User Preferences
function savePreference(key, value) {
    localStorage.setItem(`soundwave_${key}`, JSON.stringify(value));
}

function getPreference(key) {
    const item = localStorage.getItem(`soundwave_${key}`);
    return item ? JSON.parse(item) : null;
}

// Newsletter Signup (placeholder function)
function subscribeNewsletter(email) {
    if (validateEmail(email)) {
        console.log('Newsletter subscription for:', email);
        alert('Thank you for subscribing to our newsletter!');
        return true;
    } else {
        alert('Please enter a valid email address.');
        return false;
    }
}

// Social Media Share Functions
function shareOnFacebook() {
    window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href), '_blank');
}

function shareOnTwitter() {
    const text = 'Check out SoundWave Festival 2025! 🎵';
    window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(window.location.href), '_blank');
}

// Map Integration (placeholder - would integrate with Google Maps or similar)
function openMap() {
    const address = "Miami Beach Convention Center, 1901 Convention Center Dr, Miami Beach, FL 33139";
    window.open('https://www.google.com/maps/search/' + encodeURIComponent(address), '_blank');
}

// Add click event to map placeholder
document.querySelector('.map-content button')?.addEventListener('click', openMap);

console.log('🎵 SoundWave Festival website loaded successfully! 🎵');