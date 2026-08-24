export function initReveal() {
  const items = document.querySelectorAll('.section, .card');
  if (!items.length) return;

  // Kiểm tra cấu hình giảm chuyển động của Hệ Điều Hành
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Thêm style chuyển động mượt
  const style = document.createElement('style');
  style.textContent = `
    .reveal-item { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .reveal-item.is-visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  items.forEach((el) => el.classList.add('reveal-item'));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // Hủy theo dõi sau khi đã hiện
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}