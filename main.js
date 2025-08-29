// Mobile menu toggle
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.getElementById('navbarMenu');
if (navbarToggle && navbarMenu) {
  navbarToggle.addEventListener('click', () => {
    const expanded = navbarToggle.getAttribute('aria-expanded') === 'true';
    navbarToggle.setAttribute('aria-expanded', !expanded);
    navbarMenu.classList.toggle('navbar__menu--open');
  });

  // Close mobile menu when clicking a link
  const navLinks = navbarMenu.querySelectorAll('.navbar__link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navbarMenu.classList.remove('navbar__menu--open');
        navbarToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        !navbarToggle.contains(e.target) && 
        !navbarMenu.contains(e.target) &&
        navbarMenu.classList.contains('navbar__menu--open')) {
      navbarMenu.classList.remove('navbar__menu--open');
      navbarToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// KEEP and IMPROVE scroll-based highlighting:
document.addEventListener('DOMContentLoaded', function () {
  const sections = [
    { id: '', nav: 'Home' },
    { id: 'services', nav: 'Services' },
    { id: 'how-it-works', nav: 'How It Works' },
    { id: 'why-us', nav: 'Why Us' },
    { id: 'about', nav: 'About' },
    { id: 'faq', nav: 'FAQ' },
    { id: 'get-in-touch', nav: 'Contact' }
  ];
  const navLinks = Array.from(document.querySelectorAll('.navbar__link'));

  function getSectionTop(id) {
    if (!id) return 0;
    const el = document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
  }

  function onScroll() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 10; // Offset for fixed navbar
    let current = 0;
    for (let i = 0; i < sections.length; i++) {
      const nextTop = getSectionTop(sections[i].id);
      if (scrollPos >= nextTop) current = i;
    }
    navLinks.forEach((link, idx) => {
      if (idx === current) {
        link.classList.add('active');
        link.style.cursor = 'default';
      } else {
        link.classList.remove('active');
        link.style.cursor = 'pointer';
      }
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll();
});

// Dark/Light mode toggle
const modeToggle = document.getElementById('modeToggle');
const modeIcon = document.getElementById('modeIcon');
function setMode(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  modeIcon.innerHTML = dark ? '&#9790;' : '&#9788;';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}
if (modeToggle && modeIcon) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) setMode(savedTheme === 'dark');
  modeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    setMode(!isDark);
  });
}

// Fixed navbar on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 0) {
    navbar.classList.add('navbar--fixed');
  } else {
    navbar.classList.remove('navbar--fixed');
  }
});

// Smooth scroll with offset for fixed navbar, including Home button
document.querySelectorAll('a[href^="#"], a[href="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') {
      e.preventDefault();
      // Scroll to top smoothly, offset for navbar
      const yOffset = navbar.offsetHeight;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const yOffset = navbar.offsetHeight;
        const y = target.getBoundingClientRect().top + window.pageYOffset - yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });
});


// Highlight nav button on scroll
document.addEventListener('DOMContentLoaded', function () {
  const sections = [
    { id: '', nav: 'Home' },
    { id: 'services', nav: 'Services' },
    { id: 'how-it-works', nav: 'How It Works' },
    { id: 'why-us', nav: 'Why Us' },
    { id: 'about', nav: 'About' },
    { id: 'faq', nav: 'FAQ' },
    { id: 'get-in-touch', nav: 'Contact' }
  ];
  const navLinks = Array.from(document.querySelectorAll('.navbar__link'));

  function getSectionTop(id) {
    if (!id) return 0;
    const el = document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
  }

  function onScroll() {
    const scrollPos = window.scrollY + 100; // Offset for fixed navbar
    let current = 0;
    for (let i = 0; i < sections.length; i++) {
      const nextTop = getSectionTop(sections[i].id);
      if (scrollPos >= nextTop) current = i;
    }
    navLinks.forEach((link, idx) => {
      if (idx === current) {
        link.classList.add('active');
        link.style.cursor = 'default';
      } else {
        link.classList.remove('active');
        link.style.cursor = 'pointer';
      }
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll();
});

// ...existing code...