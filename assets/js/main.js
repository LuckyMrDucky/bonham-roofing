document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('open');
    });
  }

  document.querySelectorAll('.faq-item button').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
    });
  });

  document.querySelectorAll('form[data-estimate-form="true"]').forEach(form => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const hp = form.querySelector('input[name="_hp_name"]');
      if (hp && hp.value.trim() !== '') return;
      const successId = form.getAttribute('data-success-target');
      const success = successId ? document.getElementById(successId) : null;
      form.style.display = 'none';
      if (success) success.classList.add('show');
    });
  });
});