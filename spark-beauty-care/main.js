/**
 * Spark Beauty Care - Main Script
 * Handles navigation, interactive components, and dynamic floating elements
 */

// Salon Configuration Details
const SALON_CONFIG = {
  phone: "+91 87938 23592",
  whatsappNumber: "918793823592", // Strict format without plus/spaces for wa.me links
  instagramUrl: "https://www.instagram.com/sparkbeauty_care?igsh=MWk1OXBienlubjh2Mw==",
  address: "XRFH+MH5, Yashobumi Soc., Dada Bhau Nagar, Laxman Nagar, Lokhande Mala Upnagar, Jail Rd, Nashik Road, Nashik, Maharashtra 422101, India",
  hours: "10:00 AM – 8:00 PM (All days)"
};

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNavigation();
  highlightActiveLink();
  renderWhatsAppFloat();
  renderDynamicConfigs();
  initServiceBookingLinks();
});

/**
 * Initialize dynamic service booking links
 */
function initServiceBookingLinks() {
  document.querySelectorAll('.js-service-book').forEach(btn => {
    const service = btn.getAttribute('data-service');
    const price = btn.getAttribute('data-price');
    const msg = `Hello Spark Beauty Care! I would like to book the "${service}" service (${price ? 'Price: ' + price : ''}).`;
    btn.href = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });
}

/**
 * Sticky Header handler
 */
function initStickyHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run immediately on load in case page is refreshed while scrolled
}

/**
 * Mobile navigation menu drawer toggle
 */
function initMobileNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close drawer when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close drawer if clicking outside the menu
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target) && navLinks.classList.contains('active')) {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}

/**
 * Highlight the active page in navigation links
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
  
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Dynamically renders the floating WhatsApp button on all pages
 */
function renderWhatsAppFloat() {
  // Check if it already exists to avoid duplicates
  if (document.getElementById('whatsapp-float-btn')) return;

  const waFloat = document.createElement('a');
  waFloat.id = 'whatsapp-float-btn';
  waFloat.href = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello Spark Beauty Care! I would like to book an appointment.")}`;
  waFloat.target = '_blank';
  waFloat.rel = 'noopener noreferrer';
  waFloat.className = 'whatsapp-float';
  waFloat.ariaLabel = 'Contact Spark Beauty Care via WhatsApp';

  // SVG WhatsApp Icon
  waFloat.innerHTML = `
    <svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
    </svg>
  `;

  document.body.appendChild(waFloat);
}

/**
 * Replace placeholders or setup dynamic values from SALON_CONFIG
 */
function renderDynamicConfigs() {
  // Update elements with class 'js-config-phone'
  document.querySelectorAll('.js-config-phone').forEach(el => {
    el.textContent = SALON_CONFIG.phone;
    if (el.tagName === 'A') {
      el.href = `tel:${SALON_CONFIG.phone.replace(/[^+\d]/g, '')}`;
    }
  });

  // Update elements with class 'js-config-address'
  document.querySelectorAll('.js-config-address').forEach(el => {
    el.textContent = SALON_CONFIG.address;
  });

  // Update elements with class 'js-config-hours'
  document.querySelectorAll('.js-config-hours').forEach(el => {
    el.textContent = SALON_CONFIG.hours;
  });

  // Update Instagram links
  document.querySelectorAll('.js-config-insta').forEach(el => {
    if (el.tagName === 'A') {
      el.href = SALON_CONFIG.instagramUrl;
    }
  });

  // Update WhatsApp direct message targets
  document.querySelectorAll('.js-config-wa-link').forEach(el => {
    if (el.tagName === 'A') {
      el.href = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello Spark Beauty Care! I have an inquiry.")}`;
    }
  });
}
