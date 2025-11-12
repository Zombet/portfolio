// Simple script for:
// 1) Reveal-on-scroll using IntersectionObserver
// 2) Mobile nav toggling
// 3) Highlight current nav link

document.addEventListener('DOMContentLoaded', function () {
  // --- reveal on scroll ---
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        // you can unobserve to avoid repeated triggers
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => obs.observe(r));

  // --- mobile nav toggle ---
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      siteNav.classList.toggle('open');
    });
  }

  // --- mark active nav link by URL ---
  const links = document.querySelectorAll('.site-nav .nav-link');
  links.forEach(link => {
    // if link href matches current pathname
    try {
      const linkPath = new URL(link.href).pathname;
      if (linkPath === location.pathname.split('/').pop() || (linkPath === '/' && location.pathname === '/')) {
        link.classList.add('active');
      }
    } catch (err) { /* ignore cross-origin */ }
  });

  // optional: smooth scroll for in-page anchors
  // (not required for multi-page site, but harmless)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      document.querySelector(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
    });
  });
});
