const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const themeToggle = document.querySelector('.theme-toggle');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

const savedTheme = localStorage.getItem('mansur-theme');
if (savedTheme === 'dark') body.classList.add('dark');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('mansur-theme', body.classList.contains('dark') ? 'dark' : 'light');
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [
      { input: form.elements.namedItem('name'), message: 'Атыңызды енгізіңіз.' },
      { input: form.elements.namedItem('email'), message: 'Дұрыс email енгізіңіз.' },
      { input: form.elements.namedItem('message'), message: 'Хабарламаңызды енгізіңіз.' }
    ];
    let valid = true;
    fields.forEach(({ input, message }) => {
      const error = input.parentElement.querySelector('.field-error');
      const isEmail = input.name === 'email';
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      const isValid = input.value.trim() && (!isEmail || emailValid);
      input.classList.toggle('invalid', !isValid);
      error.textContent = isValid ? '' : message;
      if (!isValid) valid = false;
    });
    const success = form.querySelector('.form-success');
    success.classList.toggle('show', valid);
    if (valid) form.reset();
  });
}
