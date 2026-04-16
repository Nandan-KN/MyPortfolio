// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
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

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Animate Skill Bars on Scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
        }
    });
}, observerOptions);

// Observe skills section
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// Profile Image Upload Functionality
const profileImageContainer = document.getElementById('profileImageContainer');
const profileImageInput = document.getElementById('profileImageInput');
const profileImage = document.getElementById('profileImage');
const heroInitial = document.getElementById('heroInitial');

// Load saved profile image from localStorage
window.addEventListener('load', () => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        profileImage.src = savedImage;
        profileImage.style.display = 'block';
        heroInitial.style.display = 'none';
    }
});

profileImageContainer.addEventListener('click', () => {
    profileImageInput.click();
});

profileImageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const imageUrl = e.target.result;
            profileImage.src = imageUrl;
            profileImage.style.display = 'block';
            heroInitial.style.display = 'none';
            
            // Save to localStorage
            localStorage.setItem('profileImage', imageUrl);
            
            showNotification('Profile image uploaded successfully!');
        };
        reader.readAsDataURL(file);
    } else {
        showNotification('Please select a valid image file!', 'error');
    }
});

// Resume Upload and Download Functionality
const resumeIcon = document.querySelector('.resume-icon');
const downloadBtn = document.querySelector('.download-btn');
let resumeFile = null;

// Create hidden file input
const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = '.pdf,.doc,.docx';
fileInput.style.display = 'none';

resumeIcon.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        resumeFile = file;
        // Show success message
        showNotification('Resume uploaded successfully!');
    }
});

downloadBtn.addEventListener('click', () => {
    if (resumeFile) {
        const url = URL.createObjectURL(resumeFile);
        const a = document.createElement('a');
        a.href = url;
        a.download = resumeFile.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } else {
        showNotification('Please upload a resume first!', 'error');
    }
});

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ff4757'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.home-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - scrolled / 600;
    }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.feature-card, .project-card, .about-card, .resume-card, .contact-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// Typing Effect for Hero Name
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
        const originalText = heroName.textContent;
        typeWriter(heroName, originalText, 80);
    }
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Form validation for contact form (if added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Dynamic year in footer (if footer is added)
function updateYear() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

updateYear();

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
const debouncedScroll = debounce(() => {
    // Scroll-related functions here
}, 10);

window.addEventListener('scroll', debouncedScroll);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add loading styles
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loadingStyle);
});

// Dynamic Background Effects
function createAdditionalParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    // Create additional particles dynamically
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Mouse parallax effect for orbs
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// Scroll-based parallax for background elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.gradient-overlay, .grid-lines');
    
    parallaxElements.forEach((element, index) => {
        const speed = (index + 1) * 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Create shooting stars occasionally
function createShootingStar() {
    const shootingStar = document.createElement('div');
    shootingStar.style.cssText = `
        position: fixed;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        box-shadow: 0 0 10px white;
        top: ${Math.random() * 50}%;
        left: ${Math.random() * 100}%;
        z-index: -1;
        animation: shooting-star 1s linear;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shooting-star {
            0% {
                transform: translate(0, 0);
                opacity: 1;
            }
            100% {
                transform: translate(300px, 300px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(shootingStar);
    
    setTimeout(() => {
        shootingStar.remove();
        style.remove();
    }, 1000);
}

// Create shooting stars periodically
setInterval(createShootingStar, 5000);

// Enhanced Background Effects
function createDynamicBubbles() {
    const bubblesContainer = document.querySelector('.floating-bubbles');
    if (!bubblesContainer) return;
    
    // Create additional bubbles dynamically
    for (let i = 0; i < 10; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.width = (8 + Math.random() * 12) + 'px';
        bubble.style.height = bubble.style.width;
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDelay = Math.random() * 15 + 's';
        bubble.style.animationDuration = (12 + Math.random() * 8) + 's';
        bubblesContainer.appendChild(bubble);
    }
}

function createEnergyPulses() {
    const wavesContainer = document.querySelector('.energy-waves');
    if (!wavesContainer) return;
    
    // Create additional energy waves
    for (let i = 0; i < 6; i++) {
        const wave = document.createElement('div');
        wave.className = 'wave';
        wave.style.top = (10 + Math.random() * 80) + '%';
        wave.style.animationDelay = Math.random() * 8 + 's';
        wave.style.animationDuration = (6 + Math.random() * 4) + 's';
        wavesContainer.appendChild(wave);
    }
}

// Interactive nebula effects
document.addEventListener('mousemove', (e) => {
    const nebulas = document.querySelectorAll('.nebula');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    nebulas.forEach((nebula, index) => {
        const speed = (index + 1) * 15;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        const currentTransform = nebula.style.transform || '';
        nebula.style.transform = currentTransform.replace(/translate\([^)]*\)/, '') + ` translate(${xOffset}px, ${yOffset}px)`;
    });
});

// Geometric shapes interaction
document.addEventListener('click', (e) => {
    const shapes = document.querySelectorAll('.geo-shape');
    shapes.forEach((shape, index) => {
        setTimeout(() => {
            shape.style.transform = `scale(${1.5 + Math.random()}) rotate(${Math.random() * 360}deg)`;
            setTimeout(() => {
                shape.style.transform = '';
            }, 1000);
        }, index * 100);
    });
});

// Dynamic light ray intensity
function updateLightRays() {
    const rays = document.querySelectorAll('.ray');
    const hour = new Date().getHours();
    const intensity = hour >= 6 && hour <= 18 ? 0.7 : 0.3;
    
    rays.forEach(ray => {
        ray.style.opacity = intensity + Math.random() * 0.3;
    });
}

// Create constellation connections
function createConstellations() {
    const stars = document.querySelectorAll('.stars::before, .stars::after');
    // This would require more complex implementation to connect stars with lines
    // For now, we'll add a subtle pulsing effect
    const starsLayer = document.querySelector('.stars-layer');
    if (starsLayer) {
        starsLayer.style.animation = 'pulse 4s ease-in-out infinite';
    }
}

// Enhanced shooting stars with trails
function createAdvancedShootingStar() {
    const shootingStar = document.createElement('div');
    shootingStar.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: white;
        border-radius: 50%;
        box-shadow: 0 0 15px white, 0 0 30px rgba(42, 82, 152, 0.8);
        top: ${Math.random() * 30}%;
        left: ${Math.random() * 100}%;
        z-index: -1;
    `;
    
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 100px;
        height: 2px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
        top: ${shootingStar.style.top};
        left: ${parseInt(shootingStar.style.left) - 100}px;
        z-index: -1;
        transform-origin: right center;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes advanced-shooting-star {
            0% {
                transform: translate(0, 0);
                opacity: 1;
            }
            100% {
                transform: translate(400px, 400px);
                opacity: 0;
            }
        }
        @keyframes trail-fade {
            0% {
                opacity: 0.8;
                transform: scaleX(1);
            }
            100% {
                opacity: 0;
                transform: scaleX(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    shootingStar.style.animation = 'advanced-shooting-star 1.5s linear';
    trail.style.animation = 'trail-fade 1.5s linear';
    
    document.body.appendChild(shootingStar);
    document.body.appendChild(trail);
    
    setTimeout(() => {
        shootingStar.remove();
        trail.remove();
        style.remove();
    }, 1500);
}

// Initialize all effects on load
window.addEventListener('load', () => {
    createAdditionalParticles();
    createDynamicBubbles();
    createEnergyPulses();
    updateLightRays();
    createConstellations();
    
    // Update light rays every minute
    setInterval(updateLightRays, 60000);
    
    // Create advanced shooting stars more frequently
    setInterval(createAdvancedShootingStar, 3000);
});

// Console welcome message
console.log('%c Welcome to Nandan\'s Portfolio!', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%cBuilt with passion and modern web technologies', 'font-size: 14px; color: #764ba2;');
