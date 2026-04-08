const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
const fontSize = 14;
const columns = Math.floor(canvas.width / fontSize);
const drops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#00ff9d';
    ctx.font = `${fontSize}px monospace`;
    
    for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 50);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const typewriterTexts = [
    'Security Enthusiast',
    'Vibe Coder',
    'Learner',
    'Python Developer',
    'Cyber Explorer'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
    const currentText = typewriterTexts[textIndex];
    const typedText = document.querySelector('.typed-text');
    
    if (isDeleting) {
        typedText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typedText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typewriterTexts.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeWriter, typingSpeed);
}

typeWriter();

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

const animatedSections = document.querySelectorAll('.section, .hero-content');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in', 'visible');
        }
    });
}, observerOptions);

animatedSections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

const skillBars = document.querySelectorAll('.skill-progress');
const statNumbers = document.querySelectorAll('.stat-number');

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.dataset.progress;
            entry.target.style.width = `${progress}%`;
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    bar.style.width = '0';
    skillsObserver.observe(bar);
});

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.count);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    entry.target.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    entry.target.textContent = Math.floor(current);
                }
            }, 30);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
        showMessage('[-] All fields are required', 'error');
        return;
    }
    
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent from KAVIN Portfolio`;
    
    const mailtoLink = `mailto:kavin27116@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;
    
    showMessage('[+] Opening email client...', 'success');
    contactForm.reset();
});

function showMessage(text, type) {
    const existing = document.querySelector('.form-message');
    if (existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = 'form-message';
    msg.innerHTML = `<span style="color: ${type === 'success' ? 'var(--accent-primary)' : 'var(--accent-tertiary)'};">${text}</span>`;
    contactForm.appendChild(msg);
    
    setTimeout(() => msg.remove(), 4000);
}

const glitchElements = document.querySelectorAll('.glitch');

function triggerGlitch() {
    glitchElements.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = 'glitch 0.5s steps(2)';
        setTimeout(() => {
            el.style.animation = 'glitch 5s infinite';
        }, 500);
    });
}

setInterval(triggerGlitch, 5000);

glitchElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = 'glitch 0.3s infinite, flicker 0.5s infinite';
    });
    
    el.addEventListener('mouseleave', () => {
        el.style.animation = 'glitch 5s infinite';
    });
});

document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-trail';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: fixed;
        width: 8px;
        height: 8px;
        background: var(--accent-primary);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.6;
        transform: translate(-50%, -50%);
        animation: trailFade 1s ease-out forwards;
    }
    
    @keyframes trailFade {
        0% {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
    }
`;
document.head.appendChild(style);

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    navbar.style.transition = 'transform 0.3s ease';
    lastScrollTop = scrollTop;
});

console.log('%c' + '═'.repeat(50), 'color: #00ff9d');
console.log('%c  KAVIN PORTFOLIO v1.0', 'color: #00ff9d; font-size: 20px; font-weight: bold;');
console.log('%c  Security Enthusiast & Vibe Coder', 'color: #00d4ff; font-size: 12px;');
console.log('%c' + '═'.repeat(50), 'color: #00ff9d');
console.log('%c🔒 Secure Connection Established', 'color: #00ff9d; font-size: 16px;');
console.log('%c🛡️ Portfolio by KAVIN', 'color: #00d4ff; font-size: 12px;');
