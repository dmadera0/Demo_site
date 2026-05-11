/* ============================================
   DEMOSITE.COM - Main JavaScript
   Core interactivity and functionality for all pages
   ============================================ */

/* Initialize all event listeners when DOM is fully loaded */
document.addEventListener('DOMContentLoaded', function () {
  /* Initialize navigation menu and mobile hamburger */
  initNavigation();
  /* Initialize accordion (FAQ) functionality */
  initAccordions();
  /* Initialize product filtering by category */
  initProductFilters();
  /* Initialize contact form submission */
  initContactForm();
  /* Initialize newsletter form submission */
  initNewsletterForm();
  /* Initialize smooth scroll behavior */
  initSmoothScroll();
});

/* ============================================
   NAVIGATION
   Hamburger menu, sticky nav, and active link highlighting
   ============================================ */

/* Initialize navigation features */
function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  /* Toggle hamburger menu open/closed state */
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      /* Toggle active class on hamburger and nav links */
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  /* Close menu when navigation link is clicked */
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach((link) => {
    link.addEventListener('click', function () {
      /* Remove active state from hamburger and menu */
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('active');
    });
  });

  /* Add box shadow to nav on scroll (sticky effect) */
  window.addEventListener('scroll', function () {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
      /* Add shadow when scrolled down */
      nav.classList.add('scrolled');
    } else {
      /* Remove shadow at top of page */
      nav.classList.remove('scrolled');
    }
  });

  /* Highlight current page link in navigation */
  setActiveNavLink();
}

/* Set active class on current page navigation link */
function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-links a');
  /* Get current page filename from URL */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  /* Loop through all nav links and add active class to matching page */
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
   Expandable accordion functionality for FAQ section
   ============================================ */

/* Initialize accordion behavior */
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  /* Add click event listener to each accordion header */
  accordionHeaders.forEach((header) => {
    header.addEventListener('click', function () {
      const accordion = this.parentElement;
      const body = accordion.querySelector('.accordion-body');
      /* Check if accordion is already open */
      const isActive = this.classList.contains('active');

      /* Close all other accordions before opening new one */
      /* Remove active class from all accordion headers */
      document.querySelectorAll('.accordion-header').forEach((h) => {
        h.classList.remove('active');
      });
      /* Remove active class from all accordion bodies */
      document.querySelectorAll('.accordion-body').forEach((b) => {
        b.classList.remove('active');
      });

      /* Open the clicked accordion only if it wasn't already open (toggle behavior) */
      if (!isActive) {
        this.classList.add('active');
        body.classList.add('active');
      }
    });
  });
}

/* ============================================
   PRODUCT FILTERS
   Category-based product filtering functionality
   ============================================ */

/* Initialize product filter tabs */
function initProductFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card');

  /* Add click event to each filter tab */
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      /* Get the category from data attribute */
      const category = this.getAttribute('data-category');

      /* Update visual state of filter tabs */
      filterTabs.forEach((t) => t.classList.remove('active'));
      this.classList.add('active');

      /* Filter and display products matching category */
      /* Loop through all product cards */
      productCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        /* Show products that match selected category or show all if "all" selected */
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'grid';
          /* Fade in animation */
          setTimeout(() => {
            card.style.opacity = '1';
          }, 0);
        } else {
          /* Fade out and hide products that don't match */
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
   Form submission and success message handling
   ============================================ */

/* Initialize contact form submission */
function initContactForm() {
  const form = document.getElementById('contactForm');
  /* Exit if contact form not present on page */
  if (!form) return;

  /* Handle form submission */
  form.addEventListener('submit', function (e) {
    /* Prevent default form submission behavior */
    e.preventDefault();

    /* Extract form field values */
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    /* Display personalized success message */
    const successMessage = document.getElementById('formSuccess');
    if (successMessage) {
      successMessage.classList.add('show');
      successMessage.textContent = `Thank you, ${name}! We'll contact you at ${email} shortly.`;

      /* Scroll form success message into view */
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      /* Clear all form fields */
      form.reset();

      /* Hide success message after 5 seconds */
      setTimeout(() => {
        successMessage.classList.remove('show');
      }, 5000);
    }
  });
}

/* ============================================
   NEWSLETTER FORM
   Newsletter signup form handling and confirmation
   ============================================ */

/* Initialize newsletter form submission */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  /* Exit if newsletter form not present on page */
  if (!form) return;

  /* Handle newsletter form submission */
  form.addEventListener('submit', function (e) {
    /* Prevent default form submission behavior */
    e.preventDefault();

    /* Get email value from form input */
    const email = this.querySelector('input[type="email"]').value;
    /* Get success message element */
    const successMsg = document.querySelector('.newsletter-success');

    if (successMsg) {
      /* Display personalized confirmation message */
      successMsg.textContent = `Great! Check your email at ${email} to confirm subscription.`;
      successMsg.style.display = 'block';

      /* Hide message and reset form after 4 seconds */
      setTimeout(() => {
        successMsg.style.display = 'none';
        form.reset();
      }, 4000);
    } else {
      /* If no success element exists, just reset the form */
      form.reset();
    }
  });
}

/* ============================================
   SMOOTH SCROLL
   Browser smooth scroll behavior implementation
   ============================================ */
/* Note: Primary smooth scroll handled via CSS (html { scroll-behavior: smooth; }) */
/* This function provides smooth scroll for anchor links */
function initSmoothScroll() {
  /* Find all links that point to page sections (#) */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      /* Prevent default link jump behavior */
      e.preventDefault();
      /* Get the target element from href */
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        /* Smoothly scroll to target element */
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
   Helper functions for common operations
   ============================================ */

/* Format price helper - converts number to USD currency format */
function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

/* Generate star rating helper - creates star display based on numeric rating */
function generateStars(rating) {
  let stars = '';
  for (let i = 0; i < 5; i++) {
    /* Add filled star (★) if within rating, empty star (☆) otherwise */
    stars += i < rating ? '★' : '☆';
  }
  return stars;
}

/* Initialization complete - script loaded successfully */
console.log('Demosite.com loaded successfully');
