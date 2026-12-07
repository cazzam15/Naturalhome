// Mobile menu (hub #292): the Menu button opens and closes the nav links below 720px.
document.querySelectorAll('.nav-toggle').forEach((btn) => {
  const links = document.getElementById(btn.getAttribute('aria-controls'));
  if (!links) return;
  const set = (open) => { links.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => set(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
});
