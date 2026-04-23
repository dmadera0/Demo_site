/* ============================================
   DEMOSITE.COM - Main JavaScript
   Core interactivity and functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  initNavigation();
  initAccordions();
  initProductFilters();
  initContactForm();
  initNewsletterForm();
  initSmoothScroll();
});

/* ============================================
   NAVIGATION
   ============================================ */

function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  // Hamburger menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  // Close menu when link is clicked
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach((link) => {
    link.addEventListener('click', function () {
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('active');
    });
  });

  // Sticky nav on scroll
  window.addEventListener('scroll', function () {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Set active link based on current page
  setActiveNavLink();
}

function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ============================================
   ACCORDION (FAQ)
   ============================================ */

function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach((header) => {
    header.addEventListener('click', function () {
      const accordion = this.parentElement;
      const body = accordion.querySelector('.accordion-body');
      const isActive = this.classList.contains('active');

      // Close all accordions
      document.querySelectorAll('.accordion-header').forEach((h) => {
        h.classList.remove('active');
      });
      document.querySelectorAll('.accordion-body').forEach((b) => {
        b.classList.remove('active');
      });

      // Open clicked accordion if it wasn't already open
      if (!isActive) {
        this.classList.add('active');
        body.classList.add('active');
      }
    });
  });
}

/* ============================================
   PRODUCT FILTERS
   ============================================ */

function initProductFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      const category = this.getAttribute('data-category');

      // Update active tab
      filterTabs.forEach((t) => t.classList.remove('active'));
      this.classList.add('active');

      // Filter products
      productCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'grid';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 0);
        } else {
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ============================================
   CONTACT FORM
   ============================================ */

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Show success message
    const successMessage = document.getElementById('formSuccess');
    if (successMessage) {
      successMessage.classList.add('show');
      successMessage.textContent = `Thank you, ${name}! We'll contact you at ${email} shortly.`;

      // Scroll to message
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // Reset form
      form.reset();

      // Hide message after 5 seconds
      setTimeout(() => {
        successMessage.classList.remove('show');
      }, 5000);
    }
  });
}

/* ============================================
   NEWSLETTER FORM
   ============================================ */

function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = this.querySelector('input[type="email"]').value;
    const successMsg = document.querySelector('.newsletter-success');

    if (successMsg) {
      successMsg.textContent = `Great! Check your email at ${email} to confirm subscription.`;
      successMsg.style.display = 'block';

      setTimeout(() => {
        successMsg.style.display = 'none';
        form.reset();
      }, 4000);
    } else {
      // If no success element, just reset the form
      form.reset();
    }
  });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Format price helper
function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

// Generate star rating HTML
function generateStars(rating) {
  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += i < rating ? '★' : '☆';
  }
  return stars;
}

// Log for testing
console.log('Demosite.com loaded successfully');
