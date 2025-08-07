// Smooth scroll for anchor links
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.hash && document.querySelector(this.hash)) {
            e.preventDefault();
            document.querySelector(this.hash).scrollIntoView({ behavior: 'smooth' });
        }
    });
});
// Scroll-to-top button
const scrollBtn = document.getElementById('scroll-top');
if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

  const themeToggle = document.getElementById('theme-toggle');

  if (themeToggle) {
      // Load saved theme
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
          document.body.classList.add('dark');
          themeToggle.classList.add('active');
          themeToggle.innerHTML = '☀️';
      } else {
          themeToggle.innerHTML = '🌙';
      }

      // Toggle on click
      themeToggle.addEventListener('click', () => {
          const isDark = document.body.classList.toggle('dark');
          themeToggle.classList.toggle('active', isDark);
          themeToggle.innerHTML = isDark ? '☀️' : '🌙';
          localStorage.setItem('theme', isDark ? 'dark' : 'light');
      });
  }


// Contact form validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const formMsg = document.getElementById('form-message');
        let valid = true;
        formMsg.textContent = '';
        if (name.length < 2) {
            valid = false;
            formMsg.textContent = 'Please enter your name.';
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            valid = false;
            formMsg.textContent = 'Please enter a valid email.';
        } else if (message.length < 10) {
            valid = false;
            formMsg.textContent = 'Message should be at least 10 characters.';
        }
        if (valid) {
            formMsg.textContent = 'Thank you for reaching out!';
            formMsg.style.color = 'green';
            contactForm.reset();
        } else {
            formMsg.style.color = 'var(--primary)';
        }
    });
}
