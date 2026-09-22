const toggle = document.querySelector('.theme-toggle');
let dark = false;
try { dark = localStorage.getItem('kashif-theme') === 'dark'; } catch (_) {}
function applyTheme() {
  document.body.classList.toggle('dark', dark);
  if (toggle) {
    toggle.textContent = dark ? 'Light mode' : 'Dark mode';
    toggle.setAttribute('aria-pressed', String(dark));
  }
}
applyTheme();
if (toggle) toggle.addEventListener('click', () => {
  dark = !dark;
  applyTheme();
  try { localStorage.setItem('kashif-theme', dark ? 'dark' : 'light'); } catch (_) {}
});
