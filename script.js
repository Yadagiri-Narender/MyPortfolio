/* ==========================================================================
   ALEX RIVERA PORTFOLIO — INTERACTIVE SCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Canvas Particle Background
  initParticleBackground();

  // Typewriter Effect
  initTypewriter();

  // Theme Customizer Accent Switcher
  initThemeCustomizer();

  // Navigation Mobile Menu & Scroll Effects
  initNavigation();

  // Bio Tabs
  initBioTabs();

  // Stat Counter Observer
  initStatCounters();

  // Project Filtering & Modals
  initProjects();

  // Resume Modal & Print
  initResumeModal();

  // Contact Form & Toast Notifications
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Canvas Particle Background
   -------------------------------------------------------------------------- */
function initParticleBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.fill();
    }
  }

  const particleCount = Math.min(Math.floor(window.innerWidth / 20), 60);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist / 120)})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* --------------------------------------------------------------------------
   2. Typewriter Effect
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const typedElem = document.querySelector('.typed-text');
  if (!typedElem) return;

  const phrases = [
    "B.Tech CS Student.",
    "MERN Stack Developer.",
    "Python & Backend Engineer.",
    "AI & Cloud Tech Enthusiast."
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedElem.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typedElem.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 1800; // Pause at top
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   3. Theme Customizer Accent Switcher
   -------------------------------------------------------------------------- */
function initThemeCustomizer() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const dropdown = document.getElementById('theme-dropdown');
  const colorDots = document.querySelectorAll('.color-dot');

  // Load saved theme
  const savedTheme = localStorage.getItem('portfolio-theme') || 'cyan';
  setTheme(savedTheme);

  if (toggleBtn && dropdown) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && e.target !== toggleBtn) {
        dropdown.classList.remove('show');
      }
    });
  }

  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const color = dot.dataset.color;
      setTheme(color);
      localStorage.setItem('portfolio-theme', color);
    });
  });

  function setTheme(colorName) {
    document.documentElement.setAttribute('data-theme', colorName);
    colorDots.forEach(dot => {
      if (dot.dataset.color === colorName) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. Navigation Controls
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');

  // Sticky Navbar Shrink
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Active Link Observer
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Back to top button
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   5. Bio Tabs
   -------------------------------------------------------------------------- */
function initBioTabs() {
  const tabs = document.querySelectorAll('.bio-tab');
  const contents = document.querySelectorAll('.bio-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const targetId = `tab-${tab.dataset.tab}`;
      const targetElem = document.getElementById(targetId);
      if (targetElem) targetElem.classList.add('active');
    });
  });
}

/* --------------------------------------------------------------------------
   6. Stat Counters
   -------------------------------------------------------------------------- */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(counter => {
          const target = +counter.dataset.target;
          let count = 0;
          const speed = target / 30;

          const updateCount = () => {
            count += speed;
            if (count < target) {
              counter.textContent = Math.ceil(count);
              setTimeout(updateCount, 30);
            } else {
              counter.textContent = target;
            }
          };
          updateCount();
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   7. Projects Filter & Details Modal
   -------------------------------------------------------------------------- */
const projectsData = {
  project1: {
    title: "Online Event Booking & Management System",
    category: "Backend / Node.js & SQLite",
    image: "assets/project1.png",
    description: "A backend-driven event booking platform built with Node.js, Express.js, and SQLite. Features secure authentication, role-based access control, RESTful API routes, and optimized database queries.",
    tech: ["Node.js", "Express.js", "SQLite", "JavaScript", "REST APIs"],
    features: [
      "Secure authentication and role-based access management",
      "RESTful API design and optimized database query execution",
      "Modular backend architecture with input validation & error handling",
      "High performance data retrieval efficiency"
    ],
    github: "https://github.com/Yadagiri-Narender"
  },
  project2: {
    title: "Collaborative Student Learning & Skill Management",
    category: "Full-Stack / MERN Stack",
    image: "assets/project2.png",
    description: "A full-stack collaborative platform designed for student skill tracking, peer content management, and learning progress monitoring utilizing the MERN stack.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Git"],
    features: [
      "Full-stack MERN architecture with scalable backend APIs",
      "JWT-based secure user authentication and session handling",
      "Structured MongoDB database schema design",
      "Component-based React frontend with Git version control"
    ],
    github: "https://github.com/Yadagiri-Narender"
  },
  project3: {
    title: "Personal Portfolio Website",
    category: "Web Development / Flask & JS",
    image: "assets/project3.png",
    description: "An interactive, modern personal portfolio website built with HTML5, CSS3, JavaScript, and Flask backend logic to showcase resume, projects, and contact info.",
    tech: ["HTML5", "CSS3", "JavaScript", "Flask", "SDLC"],
    features: [
      "Responsive glassmorphic UI with ambient particle animation",
      "Dynamic color accent theme switcher with dark mode",
      "Flask backend integration for form processing",
      "Follows SDLC best practices for clean and maintainable code"
    ],
    github: "https://github.com/Yadagiri-Narender"
  }
};

function initProjects() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category.includes(filter)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal event bindings
  const viewBtns = document.querySelectorAll('.view-details-btn');
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pId = btn.dataset.project;
      openProjectModal(pId);
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('show');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });
  }
}

function openProjectModal(pId) {
  const data = projectsData[pId];
  if (!data) return;

  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-body-content');

  content.innerHTML = `
    <div style="margin-bottom: 20px;">
      <span class="project-tag">${data.category}</span>
      <h2 style="font-size: 1.8rem; margin-top: 8px;">${data.title}</h2>
    </div>
    
    <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 20px; border: 1px solid var(--glass-border);">
    
    <p style="color: var(--text-muted); margin-bottom: 20px;">${data.description}</p>
    
    <h4 style="font-size: 1.1rem; margin-bottom: 10px;">Key Highlights</h4>
    <ul style="padding-left: 20px; margin-bottom: 20px; color: var(--text-muted);">
      ${data.features.map(f => `<li>${f}</li>`).join('')}
    </ul>

    <h4 style="font-size: 1.1rem; margin-bottom: 10px;">Technologies Used</h4>
    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px;">
      ${data.tech.map(t => `<span class="project-tag" style="background: rgba(255,255,255,0.06); color: var(--text-main);">${t}</span>`).join('')}
    </div>

    <div style="display: flex; gap: 12px;">
      <a href="${data.github}" target="_blank" class="btn btn-primary btn-sm">
        <i data-lucide="code-2"></i> View GitHub Repository
      </a>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
  modal.classList.add('show');
}

/* --------------------------------------------------------------------------
   8. Resume Modal & Print
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const openBtn = document.getElementById('open-resume-btn');
  const modal = document.getElementById('resume-modal');
  const closeBtn = document.getElementById('resume-close');
  const printBtn = document.getElementById('print-resume-btn');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('show');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('show');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* --------------------------------------------------------------------------
   9. Contact Form & Toast Notifications
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Visual button state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader" class="spin"></i>`;
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Send Message</span> <i data-lucide="send"></i>`;
      if (window.lucide) lucide.createIcons();

      showToast("Thank you! Your message has been sent successfully.", "success");
      form.reset();
    }, 1200);
  });
}

function showToast(message, type = "success") {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i data-lucide="check-circle" style="color: var(--accent-color);"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
