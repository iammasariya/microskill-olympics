// Animated Counter
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Initialize counters when they come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all counter elements
document.querySelectorAll('[data-target]').forEach(counter => {
    counterObserver.observe(counter);
});

// Demo Challenge Functionality
let challengeTimer;
let timeRemaining = 300; // 5 minutes in seconds
let challengeActive = false;

function startDemoChallenge() {
    const startScreen = document.getElementById('challengeStart');
    const activeScreen = document.getElementById('challengeActive');
    const timerDisplay = document.getElementById('timer');
    
    startScreen.style.display = 'none';
    activeScreen.style.display = 'block';
    challengeActive = true;
    timeRemaining = 300;
    
    // Start timer
    challengeTimer = setInterval(() => {
        timeRemaining--;
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeRemaining <= 0) {
            clearInterval(challengeTimer);
            showChallengeComplete(50); // Timeout penalty
        }
    }, 1000);
}

function checkAnswer(answer) {
    if (!challengeActive) return;
    
    clearInterval(challengeTimer);
    challengeActive = false;
    
    const buttons = document.querySelectorAll('.option-btn');
    
    if (answer === 'A') {
        buttons[0].classList.add('correct');
        setTimeout(() => showChallengeComplete(100), 1000);
    } else {
        buttons.forEach((btn, index) => {
            if (btn.textContent.includes(answer)) {
                btn.classList.add('incorrect');
            }
            if (index === 0) {
                setTimeout(() => btn.classList.add('correct'), 500);
            }
        });
        setTimeout(() => showChallengeComplete(75), 1500);
    }
}

function showChallengeComplete(score) {
    const activeScreen = document.getElementById('challengeActive');
    const completeScreen = document.getElementById('challengeComplete');
    const scoreDisplay = document.getElementById('score');
    
    activeScreen.style.display = 'none';
    completeScreen.style.display = 'block';
    scoreDisplay.textContent = score;
    
    // Add confetti effect
    createConfetti();
}

function createConfetti() {
    const colors = ['#6366F1', '#EC4899', '#10B981', '#F59E0B', '#EF4444'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            animation: confettiFall ${2 + Math.random() * 2}s linear;
            z-index: 9999;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000);
    }
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            top: 100vh;
            transform: rotate(${Math.random() * 360}deg);
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll to signup
function scrollToSignup() {
    document.getElementById('signup').scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
    });
}

// Form submission
document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    const button = e.target.querySelector('button[type="submit"]');
    const originalText = button.innerHTML;
    
    // Simulate form submission
    button.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⏳</span> Joining...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = '✅ You\'re in!';
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10B981;
            color: white;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
        `;
        successMessage.textContent = '🎉 Welcome to the Micro-Skill Olympics!';
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.remove();
            button.innerHTML = originalText;
            button.disabled = false;
            e.target.reset();
        }, 3000);
        
        // Update counter
        const signupCounter = document.querySelector('[data-target="500"]');
        const currentValue = parseInt(signupCounter.textContent);
        animateCounter(signupCounter, currentValue + 1, 500);
    }, 1500);
});

// Add slide in animation
const slideInStyle = document.createElement('style');
slideInStyle.textContent = `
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
    
    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(slideInStyle);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Add hover effects to leaderboard rows
document.querySelectorAll('.leaderboard-row').forEach(row => {
    row.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Add smooth transitions to navbar
navbar.style.transition = 'transform 0.3s ease-in-out';

// Feature cards animation on scroll
const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    featureObserver.observe(card);
});

// Steps animation
const stepsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 150);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.step').forEach((step, index) => {
    step.style.opacity = '0';
    step.style.transform = 'translateX(-20px)';
    step.style.transition = 'all 0.6s ease-out';
    stepsObserver.observe(step);
});

// Add floating animation to hero stats
document.querySelectorAll('.stat').forEach((stat, index) => {
    stat.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
});

const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(floatStyle);

// Add ripple effect to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Nav CTA click handler
document.querySelector('.nav-cta').addEventListener('click', scrollToSignup);