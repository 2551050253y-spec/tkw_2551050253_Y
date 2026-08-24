// js/theme.js
export function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  if (!themeToggle) return;

  function updateIcon(isDark) {
    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀' : '☾';
    }
    themeToggle.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');
  }

  const isDarkInitial = document.documentElement.classList.contains('dark');
  updateIcon(isDarkInitial);

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateIcon(isDark);
  });
}
