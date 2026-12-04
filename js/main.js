// Mobile menu. (The "js" class is set in each page head so the menu
// stays visible if scripts are turned off.)
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  const setOpen = (open) => {
    links.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('nav-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('nav-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

// "Copy address" button on the contact page.
document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Copied';
    } catch (err) {
      button.textContent = button.dataset.copy;
    }
  });
});
