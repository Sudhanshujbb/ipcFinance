// Mobile menu toggle (already attached inline in pages, but kept here for consistency)
document.addEventListener('DOMContentLoaded', () => {
  const mobileBtn = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Smooth scrolling for internal links
  const smoothLinks = document.querySelectorAll('a[href^="#"]');
  smoothLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Contact form validation
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      // Reset error messages
      document.querySelectorAll('.text-red-600').forEach(el => el.classList.add('hidden'));

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      let valid = true;

      if (!name) {
        document.getElementById('error-name').classList.remove('hidden');
        valid = false;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('error-email').classList.remove('hidden');
        valid = false;
      }
      if (!message) {
        document.getElementById('error-message').classList.remove('hidden');
        valid = false;
      }

      if (valid) {
        // Here you would normally send the data to a backend or Formspree/Netlify.
        // For this static demo we just show a success message.
        document.getElementById('success-msg').classList.remove('hidden');
        form.reset();
      }
    });
  }
});