// Mobile Menu Toggle 
const menuToggle = document.querySelector('.menuToggle');
const navLinks = document.querySelector('.navLinks');

function toggleMenu() {
  navLinks.classList.toggle('open');

  const expanded = navLinks.classList.contains('open');
  menuToggle.setAttribute('aria-expanded', expanded);
  menuToggle.textContent = expanded ? '✕' : '☰';
}

menuToggle.addEventListener('click', toggleMenu);

// Close menu when a link is clicked (mobile UX)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      toggleMenu();
    }
  });
});

// Contact form validation
const contactForm = document.querySelector('form');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (name === '' || email === '' || message === '') {
    formMessage.textContent = 'Please fill out all fields.';
    formMessage.style.color = 'red';
  } else {
    formMessage.textContent = 'Thank you! Your message has been sent.';
    formMessage.style.color = 'green';
    contactForm.reset();
  }
});
