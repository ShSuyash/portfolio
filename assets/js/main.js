/**
 * Portfolio Interactive Logic
 * Shreyansh Suyash - Computational Biologist & AI Researcher
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Initialize All Subsystems ---
  initLoader();
  initTheme();
  initMobileMenu();
  initTyping();
  initBioNetwork();
  initScrollEffects();
  initCustomCursor();
  initContactForm();
  initA11y();
});

/* ==========================================
   1. Loader Overlay
   ========================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Let loading animation run, then fade out
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
      // Trigger reveal animation for hero elements
      document.querySelectorAll('#hero .reveal').forEach(el => {
        el.classList.add('active');
      });
    }, 600);
  });

  // Fallback if window load takes too long
  setTimeout(() => {
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
  }, 3000);
}

/* ==========================================
   2. Theme Switcher (Dark / Light Mode)
   ========================================== */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const sunIcon = toggleBtn.querySelector('.sun-icon');
  const moonIcon = toggleBtn.querySelector('.moon-icon');

  // Check saved theme or user preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.body.classList.add('dark-mode');
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
  } else {
    document.body.classList.remove('dark-mode');
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
  }

  // Toggle Action
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    if (isDark) {
      if (sunIcon) sunIcon.style.display = 'block';
      if (moonIcon) moonIcon.style.display = 'none';
    } else {
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'block';
    }

    // Refresh canvas particles color if needed
    if (window.particleSystemInstance) {
      window.particleSystemInstance.updateColors();
    }
  });
}

/* ==========================================
   3. Mobile Navigation Menu
   ========================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!menuToggle || !navLinks) return;

  const menuIcon = menuToggle.querySelector('i');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const isOpen = navLinks.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    
    if (isOpen) {
      menuIcon.setAttribute('data-lucide', 'x');
    } else {
      menuIcon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons(); // Refresh Lucide icons
  });

  // Close menu when clicking link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuIcon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuIcon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    }
  });
}

/* ==========================================
   4. Typing Carousel Animation
   ========================================== */
function initTyping() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  const phrases = [
    'Computational Biologist',
    'AI Researcher',
    'Data Scientist in Biology',
    'Bioinformatics Engineer'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 150;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      delay = 60; // Faster deleting
    } else {
      target.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      delay = 120; // Natural typing speed
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2000; // Hold phrase at the end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 500; // Short pause before typing next
    }

    setTimeout(type, delay);
  }

  // Start typing loop
  setTimeout(type, 1000);
}

/* ==========================================
   5. HTML5 Bio-Network Particle Background
   ========================================== */
function initBioNetwork() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId;
  let particles = [];
  const maxParticles = 90;

  // Track Mouse
  const mouse = {
    x: null,
    y: null,
    radius: 150
  };

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1.5;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--accent-1').trim();
      ctx.fill();
    }

    update() {
      // Bounce off walls
      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

      this.x += this.vx;
      this.y += this.vy;

      // Mouse interaction (gentle repulsion)
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.2;
          this.y += Math.sin(angle) * force * 1.2;
        }
      }
    }
  }

  function resizeCanvas() {
    const parent = canvas.parentElement;
    canvas.width = parent.offsetWidth;
    canvas.height = parent.offsetHeight;
    setupParticles();
  }

  function setupParticles() {
    particles = [];
    const count = Math.min(maxParticles, Math.floor((canvas.width * canvas.height) / 11000));
    for (let i = 0; i < count; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      particles.push(new Particle(x, y));
    }
  }

  function connectParticles() {
    const accent1 = getComputedStyle(document.body).getPropertyValue('--accent-1').trim();
    const accent2 = getComputedStyle(document.body).getPropertyValue('--accent-2').trim();
    const isDark = document.body.classList.contains('dark-mode');

    // Convert hex or rgb color to RGB values for transparency handling
    let rgbColor1 = isDark ? '45, 212, 191' : '13, 148, 136'; // Teal
    let rgbColor2 = isDark ? '129, 140, 248' : '79, 70, 229'; // Indigo

    const maxDistance = 110;

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - (dist / maxDistance)) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          
          // Gradient between nodes
          const grad = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
          grad.addColorStop(0, `rgba(${rgbColor1}, ${alpha})`);
          grad.addColorStop(1, `rgba(${rgbColor2}, ${alpha})`);
          
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Draw line to mouse
      if (mouse.x !== null && mouse.y !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = (1 - (dist / mouse.radius)) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${rgbColor1}, ${alpha})`;
          ctx.lineWidth = 1.0;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connectParticles();

    animationId = requestAnimationFrame(animate);
  }

  // Handle color system updates dynamically
  window.particleSystemInstance = {
    updateColors: () => {
      // Color values are pulled dynamically inside animate loops
    }
  };

  // Listeners
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();
}

/* ==========================================
   6. Scroll Effects & Section Reveals
   ========================================== */
function initScrollEffects() {
  const header = document.querySelector('header');
  const scrollProgressBar = document.getElementById('scroll-progress');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // 1. Scroll Progress Bar
    if (scrollProgressBar && docHeight > 0) {
      const scrollPct = (scrollPos / docHeight) * 100;
      scrollProgressBar.style.width = `${scrollPct}%`;
    }

    // 2. Sticky Header
    if (header) {
      if (scrollPos > 20) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    }

    // 3. Scroll to Top Button Visibility
    if (scrollTopBtn) {
      if (scrollPos > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }

    // 4. Navigation Link Highlighting
    let currentSectionId = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // Scroll to Top action
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 5. Scroll Reveal Animations (using IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once shown
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    // Skip revealing elements inside hero as they are animated on load
    if (!el.closest('#hero')) {
      revealObserver.observe(el);
    }
  });
}

/* ==========================================
   7. Custom Cursor Interaction
   ========================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let isMoving = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isMoving) {
      cursor.style.opacity = '1';
      isMoving = true;
    }
  });

  // Lerp motion for smooth latency effect
  function follow() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    cursorX += dx * 0.12;
    cursorY += dy * 0.12;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(follow);
  }
  follow();

  // Shrink/Grow hover state on links/buttons
  const interactives = document.querySelectorAll('a, button, input, textarea, .glass-panel, .timeline-card');
  interactives.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor.style.width = '35px';
      cursor.style.height = '35px';
      cursor.style.backgroundColor = 'rgba(45, 212, 191, 0.1)';
    });
    item.addEventListener('mouseleave', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.backgroundColor = 'transparent';
    });
  });

  // Hide cursor on leaving page
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    isMoving = false;
  });
}

/* ==========================================
   8. Form Validation & AJAX Mocking
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic Validation
    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields before sending.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showStatus('Please provide a valid email address.', 'error');
      return;
    }

    // Submit via FormSubmit AJAX API
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    showStatus('Sending your message...', '');

    fetch('https://formsubmit.co/ajax/suyash.sh19@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        subject: subject,
        message: message
      })
    })
    .then(response => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      if (response.ok) {
        return response.json();
      } else {
        throw new Error('FormSubmit returned a non-ok status.');
      }
    })
    .then(data => {
      showStatus('Thank you! Your message was sent successfully. (Note: If this is the first submit, check your email to activate FormSubmit).', 'success');
      form.reset();
    })
    .catch(error => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      console.error('Form submission error:', error);
      showStatus('Oops! Something went wrong. Please try again or email directly.', 'error');
    });
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showStatus(text, type) {
    statusEl.textContent = text;
    statusEl.className = 'form-status'; // Reset class
    if (type) {
      statusEl.classList.add(type);
    } else {
      statusEl.style.display = 'block';
      statusEl.style.backgroundColor = 'rgba(148, 163, 184, 0.1)';
      statusEl.style.color = 'var(--text-secondary)';
      statusEl.style.border = '1px solid var(--border-color)';
    }
  }
}

/* ==========================================
   9. Accessibility Improvements
   ========================================== */
function initA11y() {
  // Support visual outlines when navigating with TAB (keyboard users)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });

  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });

  // Ensure keyboard users can trigger the mobile nav toggle
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        menuToggle.click();
      }
    });
  }
}
