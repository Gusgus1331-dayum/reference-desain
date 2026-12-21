(() => {
  const root = document.documentElement;
  const buttons = [document.getElementById('themeToggle'), document.getElementById('themeToggleSide')];
  const icon = document.getElementById('themeIcon');
  const sideText = document.getElementById('sideThemeText');

  function setTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    if (icon) icon.textContent = dark ? '☀' : '☾';
    if (sideText) sideText.textContent = dark ? 'Mode terang' : 'Mode gelap';
    buttons.forEach(button => {
      if (button) button.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    });
    try { localStorage.setItem('campus-os-theme', theme); } catch (_) {}
  }

  let saved = 'light';
  try { saved = localStorage.getItem('campus-os-theme') || 'light'; } catch (_) {}
  setTheme(saved);

  buttons.forEach(button => {
    if (!button) return;
    button.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  });
})();