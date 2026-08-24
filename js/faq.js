export function initFaq() {
  const root = document.getElementById('faq');
  if (!root) return;

  // Chuẩn hóa cấu trúc HTML nếu chưa có button/aria
  const faqItems = root.querySelectorAll('ul > li');
  faqItems.forEach((item, idx) => {
    const title = item.querySelector('h3');
    const content = item.querySelector('p');

    if (title && content && !title.querySelector('button')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full text-left font-display text-lg font-semibold flex justify-between items-center py-2';
      btn.setAttribute('data-faq-trigger', '');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', `faq-ans-${idx}`);
      btn.innerHTML = `<span>${title.textContent}</span><span class="faq-icon text-xl">+</span>`;

      content.id = `faq-ans-${idx}`;
      content.classList.add('hidden', 'mt-2', 'text-muted');

      title.innerHTML = '';
      title.appendChild(btn);
    }
  });

  function setOpen(trigger, open) {
    const contentId = trigger.getAttribute('aria-controls');
    const content = document.getElementById(contentId);
    const icon = trigger.querySelector('.faq-icon');

    trigger.setAttribute('aria-expanded', String(open));
    if (content) content.classList.toggle('hidden', !open);
    if (icon) icon.textContent = open ? '−' : '+';
  }

  root.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-faq-trigger]');
    if (!trigger) return;

    const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
    const triggers = root.querySelectorAll('[data-faq-trigger]');

    triggers.forEach((t) => setOpen(t, false)); // Đóng tất cả
    if (willOpen) setOpen(trigger, true); // Mở cái được click
  });
}