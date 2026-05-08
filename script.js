/* ==========================================
   ARKS AEROSPACE - JAVASCRIPT
   ========================================== */

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (mobileMenuClose && mobileMenu) {
    mobileMenuClose.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Mobile Navigation
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

  mobileNavItems.forEach(item => {
    const link = item.querySelector('.mobile-nav-link');
    const submenu = item.querySelector('.mobile-submenu');
    
    if (submenu && link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        submenu.classList.toggle('active');
        const arrow = link.querySelector('.nav-arrow');
        if (arrow) {
          arrow.style.transform = submenu.classList.contains('active') ? 'rotate(180deg)' : '';
        }
      });
    }
  });

  // Back to Top Button
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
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
  }

  // Counter Animation
  const counters = document.querySelectorAll('.stat-number');
  let counted = false;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + '+';
      }
    }, 16);
  }

  const statsSection = document.querySelector('.hero-stats');

  if (statsSection && counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          counters.forEach(counter => {
            animateCounter(counter);
          });
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Scroll Animations
  const animateElements = document.querySelectorAll('.vertical-card, .product-card, .service-card, .news-card, .feature-card, .benefit-card, .leader-card, .mv-card, .subsidiary-card');

  if (animateElements.length > 0) {
    const animateObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 100);
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      animateObserver.observe(el);
    });
  }

  // Tab Functionality
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      if (tabId) {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        const targetContent = document.getElementById(tabId);
        if (targetContent) {
          targetContent.classList.add('active');
        }
      }
    });
  });

  // Product Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('.filter-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      filterItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Contact Form EmailJS Integration
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
  
    contactForm.addEventListener('submit', function (e) {
  
      e.preventDefault();
  
      const submitBtn = document.getElementById('submit-btn');
      const formMessage = document.getElementById('form-message');
  
      const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');
      let isValid = true;
  
      requiredFields.forEach(field => {
  
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#ff4d4d';
        } else {
          field.style.borderColor = '#dcdcdc';
        }
  
      });
  
      if (!isValid) {
  
        formMessage.style.display = 'block';
        formMessage.style.background = '#ffe5e5';
        formMessage.style.color = '#cc0000';
        formMessage.style.border = '1px solid #ffb3b3';
  
        formMessage.innerHTML = `
          <strong>Please fill all required fields correctly.</strong>
        `;
  
        return;
      }
  
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';
  
      emailjs.sendForm(
        'service_9caz6k4',
        'template_1svjs4s',
        '#contact-form'
      )
  
      .then(function () {
  
        formMessage.style.display = 'block';
        formMessage.style.background = '#e8fff1';
        formMessage.style.color = '#146c43';
        formMessage.style.border = '1px solid #b7ebc6';
  
        formMessage.innerHTML = `
          <strong>✅ Message Sent Successfully</strong><br>
          Your requirement has been received successfully.
          We will get back to you within 2–3 working days.
        `;
  
        contactForm.reset();
  
      })
  
      .catch(function (error) {
  
        formMessage.style.display = 'block';
        formMessage.style.background = '#ffe5e5';
        formMessage.style.color = '#cc0000';
        formMessage.style.border = '1px solid #ffb3b3';
  
        formMessage.innerHTML = `
          <strong>❌ Failed to send message.</strong><br>
          Please try again later.
        `;
  
        console.error('EmailJS Error:', error);
  
      })
  
      .finally(function () {
  
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message';
  
      });
  
    });
  
  }

  // Header Scroll Effect
  const header = document.querySelector('.header');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
      } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
      }
    });
  }

// Header Scroll Effect
  const newsletterForms = document.querySelectorAll('.newsletter-form');

  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        alert('Thank you for subscribing to our newsletter!');
        form.reset();
      }
    });
  });

  // Job Application Form
  const jobForm = document.querySelector('.job-application-form');

  if (jobForm) {
    jobForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for applying! We will review your application and get back to you soon.');
      jobForm.reset();
    });
  }

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (mobileMenu && mobileMenu.classList.contains('active')) {
      if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });

  // Parallax Effect on Hero (subtle)
  const heroContent = document.querySelector('.hero-content');

  if (heroContent) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < 800) {
        heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
        heroContent.style.opacity = 1 - (scrolled * 0.0008);
      }
    });
  }
});
