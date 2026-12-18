const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** Apply the platform mode, falling back to the OS preference. @returns {void} */
function applyMode() {
  const mode = root.dataset.theme;
  root.style.colorScheme = mode === 'light' || mode === 'dark' ? mode : preference.matches ? 'dark' : 'light';
}
applyMode();
preference.addEventListener('change', applyMode);
new MutationObserver(applyMode).observe(root, {attributes: true, attributeFilter: ['data-theme']});
