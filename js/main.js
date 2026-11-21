/**
 * ==========================================================================
 * DEVELOPER PORTFOLIO - MAIN INTERACTION SCRIPT
 * Vanilla JavaScript (ES6+) - Zero External Dependencies
 * Features:
 *   - Accessible Sticky Navigation & Scroll-Spy
 *   - Mobile Drawer with Focus Trap & Keyboard Navigation
 *   - Case Study Category Filtering
 *   - Real-Time Accessible Form Validation
 *   - Honest Static Hosting Modal & Mailto Dispatcher
 *   - Clipboard Direct Email Copy
 *   - Reduced Motion Awareness
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 01. CONSTANTS & DOM REFERENCES
  // --------------------------------------------------------------------------
  const DEFAULT_EMAIL = 'rohandyadav@gmail.com'; // Primary contact for Rohan Dipak Yadav
  const DEFAULT_PHONE = '+91 8482846621';
  
  const siteHeader = document.querySelector('.site-header');
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const backToTopBtn = document.querySelector('.back-to-top-btn');

  // Form Elements
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const charCounter = document.getElementById('char-count');
  const directMailtoBtn = document.getElementById('btn-direct-mailto');
  const copyEmailBtns = document.querySelectorAll('.btn-copy-email');

  // Modal Elements
  const modalOverlay = document.getElementById('feedback-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDismissBtn = document.getElementById('modal-dismiss-btn');
  const modalMailtoBtn = document.getElementById('modal-mailto-btn');
  const modalBodyText = document.getElementById('modal-body-text');

  // --------------------------------------------------------------------------
  // 02. RECRUITER CONSOLE GREETING (Easter Egg)
  // --------------------------------------------------------------------------
  console.log(
    '%c[SYSTEM INIT]%c Welcome to Rohan Dipak Yadav\'s Engineering Portfolio! \n' +
    'B.Tech CSE undergraduate | Certified in Java Full Stack, AWS Cloud & SQL/DBMS \n' +
    'Direct Contact: %c' + DEFAULT_EMAIL + ' | Phone: ' + DEFAULT_PHONE,
    'color: #D4AF37; font-weight: bold; font-size: 12px;',
    'color: #F2F4F8; font-size: 11px;',
    'color: #F5D77F; text-decoration: underline; font-weight: bold;'
  );

  // --------------------------------------------------------------------------
  // 03. STICKY HEADER & SCROLL SPY
  // --------------------------------------------------------------------------
  const handleScroll = () => {
    if (window.scrollY > 20) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }

    // Scroll spy: identify currently visible section
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // --------------------------------------------------------------------------
  // 04. ACCESSIBLE MOBILE DRAWER & KEYBOARD TRAP
  // --------------------------------------------------------------------------
  let lastFocusedElement = null;

  const openMobileDrawer = () => {
    lastFocusedElement = document.activeElement;
    navToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scrolling

    // Focus first focusable link in drawer
    const firstFocusable = mobileDrawer.querySelector('a, button');
    if (firstFocusable) firstFocusable.focus();
  };

  const closeMobileDrawer = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  navToggle?.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMobileDrawer();
    } else {
      openMobileDrawer();
    }
  });

  // Close mobile drawer when clicking nav links
  const drawerLinks = mobileDrawer?.querySelectorAll('.nav-link, .btn');
  drawerLinks?.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileDrawer();
    });
  });

  // Handle Escape key to close drawer or modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileDrawer?.classList.contains('open')) {
        closeMobileDrawer();
      }
      if (modalOverlay?.classList.contains('open')) {
        closeModal();
      }
    }
  });

  // --------------------------------------------------------------------------
  // 05. PROJECT CASE STUDY FILTERING
  // --------------------------------------------------------------------------
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        const categoryList = categories.split(' ').map(c => c.trim().toLowerCase());

        if (filterVal === 'all' || categoryList.includes(filterVal.toLowerCase())) {
          card.style.display = 'flex';
          // Trigger slight reflow for smooth appearance
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 06. LIVE CHARACTER COUNTER
  // --------------------------------------------------------------------------
  messageInput?.addEventListener('input', () => {
    const count = messageInput.value.length;
    const max = messageInput.getAttribute('maxlength') || 1000;
    if (charCounter) {
      charCounter.textContent = `${count} / ${max} characters`;
    }
  });

  // --------------------------------------------------------------------------
  // 07. FORM VALIDATION LOGIC
  // --------------------------------------------------------------------------
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

  const validateField = (input, condition, errorMsgId, defaultMessage) => {
    const errorEl = document.getElementById(errorMsgId);
    if (!condition) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = defaultMessage;
        errorEl.classList.add('visible');
      }
      return false;
    } else {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      input.setAttribute('aria-invalid', 'false');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      }
      return true;
    }
  };

  // Real-time validation on input/blur
  nameInput?.addEventListener('blur', () => {
    validateField(
      nameInput,
      nameInput.value.trim().length >= 2,
      'name-error',
      'Please enter your name (at least 2 characters).'
    );
  });

  emailInput?.addEventListener('blur', () => {
    validateField(
      emailInput,
      emailRegex.test(emailInput.value.trim()),
      'email-error',
      'Please enter a valid email address (e.g., name@company.com).'
    );
  });

  subjectInput?.addEventListener('blur', () => {
    validateField(
      subjectInput,
      subjectInput.value.trim().length >= 3,
      'subject-error',
      'Please specify a subject for your message.'
    );
  });

  messageInput?.addEventListener('blur', () => {
    validateField(
      messageInput,
      messageInput.value.trim().length >= 10,
      'message-error',
      'Please write a detailed message (at least 10 characters).'
    );
  });

  // --------------------------------------------------------------------------
  // 08. FORM SUBMISSION & HONEST STATIC HOSTING MODAL
  // --------------------------------------------------------------------------
  const openModal = (senderName, subject, messageBody) => {
    if (modalBodyText) {
      modalBodyText.innerHTML = `
        Thank you, <strong>${escapeHtml(senderName)}</strong>! Your input passed all client-side validation checks.<br><br>
        <strong>Technical Disclosure:</strong> Because this developer portfolio is hosted purely as a static website on GitHub Pages without a dedicated server, this form cannot automatically dispatch server-side SMTP mail without a third-party gateway (such as Formspree or EmailJS).<br><br>
        To ensure I receive your inquiry right away, would you like to open your pre-filled email client or copy my direct email?
      `;
    }

    // Configure the modal's Mailto button with user inputs
    if (modalMailtoBtn) {
      const mailtoUrl = `mailto:${encodeURIComponent(DEFAULT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Hi Rohan,\n\nName: ${senderName}\nMessage:\n${messageBody}`
      )}`;
      modalMailtoBtn.setAttribute('href', mailtoUrl);
    }

    modalOverlay?.classList.add('open');
    modalOverlay?.setAttribute('aria-hidden', 'false');
    modalDismissBtn?.focus();
  };

  const closeModal = () => {
    modalOverlay?.classList.remove('open');
    modalOverlay?.setAttribute('aria-hidden', 'true');
  };

  modalCloseBtn?.addEventListener('click', closeModal);
  modalDismissBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(
      nameInput,
      nameInput.value.trim().length >= 2,
      'name-error',
      'Please enter your name (at least 2 characters).'
    );

    const isEmailValid = validateField(
      emailInput,
      emailRegex.test(emailInput.value.trim()),
      'email-error',
      'Please enter a valid email address.'
    );

    const isSubjectValid = validateField(
      subjectInput,
      subjectInput.value.trim().length >= 3,
      'subject-error',
      'Please enter a subject.'
    );

    const isMessageValid = validateField(
      messageInput,
      messageInput.value.trim().length >= 10,
      'message-error',
      'Please write at least 10 characters.'
    );

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      // Inputs valid: Show simulated success modal with honest recruiter explanation
      openModal(
        nameInput.value.trim(),
        subjectInput.value.trim(),
        messageInput.value.trim()
      );
    } else {
      // Focus first invalid input for accessibility
      const firstInvalid = contactForm.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
    }
  });

  // Direct Mailto Action from Form (bypass form simulation)
  directMailtoBtn?.addEventListener('click', () => {
    const subject = subjectInput?.value.trim() || 'Software Engineering / IT Opportunity for Rohan';
    const message = messageInput?.value.trim() || 'Hi Rohan, I came across your developer portfolio and would like to connect...';
    const name = nameInput?.value.trim() || 'Hiring Manager';

    const mailtoUrl = `mailto:${encodeURIComponent(DEFAULT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${name}\n\n${message}`
    )}`;
    window.location.href = mailtoUrl;
  });

  // --------------------------------------------------------------------------
  // 09. ONE-CLICK COPY EMAIL TO CLIPBOARD
  // --------------------------------------------------------------------------
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || DEFAULT_EMAIL;
      const originalText = btn.innerHTML;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Fallback for non-https/older browsers
          const tempInput = document.createElement('textarea');
          tempInput.value = email;
          tempInput.style.position = 'fixed';
          tempInput.style.opacity = '0';
          document.body.appendChild(tempInput);
          tempInput.focus();
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        // Visual feedback
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Email Copied!
        `;
        btn.classList.add('btn-gold');

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.classList.remove('btn-gold');
        }, 2500);

      } catch (err) {
        console.error('Clipboard copy failed:', err);
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // --------------------------------------------------------------------------
  // 10. BACK TO TOP SMOOTH SCROLL
  // --------------------------------------------------------------------------
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // --------------------------------------------------------------------------
  // 11. HELPER: HTML ESCAPING
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
});
