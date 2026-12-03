document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector('.icon-chevron-down');

      btn.setAttribute('aria-expanded', !isOpen);
      panel.classList.toggle('grid-rows-[0fr]', isOpen);
      panel.classList.toggle('grid-rows-[1fr]', !isOpen);

      if (icon) {
        icon.classList.toggle('rotate-180', !isOpen);
      }
    });
  });
});
