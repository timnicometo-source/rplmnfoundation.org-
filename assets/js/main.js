document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');

  if (header && toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const form = document.querySelector('[data-demo-contact-form]');
  const message = document.querySelector('[data-thank-you-message]');

  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      message.classList.add('show');
      form.reset();
      message.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});
