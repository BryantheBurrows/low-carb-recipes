// client/public/theme-init.js
// Runs synchronously in <head> to set the theme class before React mounts,
// preventing a light/dark "flash". Keep the storage key in sync with ThemeProvider.
(function () {
  try {
    var stored = localStorage.getItem('recipes-theme') || 'system';
    var dark =
      stored === 'dark' || (stored === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.add(dark ? 'dark' : 'light');
  } catch (e) {
    /* localStorage unavailable (privacy mode) — fall back to light. */
  }
})();
