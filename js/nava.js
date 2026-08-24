export function initNav() {
  const toggleBtn = document.querySelector('button[aria-label="Mở menu"], button[aria-label="Đóng menu"]');
  const menu = document.querySelector('header ul');
  const header = document.querySelector('header');

  if (!toggleBtn || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('hidden', !open);
    menu.classList.toggle('flex', open);
    menu.classList.toggle('flex-col', open);
    menu.classList.toggle('absolute', open);
    menu.classList.toggle('top-full', open);
    menu.classList.toggle('left-0', open);
    menu.classList.toggle('w-full', open);
    menu.classList.toggle('bg-surface', open);
    menu.classList.toggle('p-5', open);

    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    document.body.classList.toggle('overflow-hidden', open);
  }

  // Toggle bấm nút
  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  // 1. Đóng bằng phím ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  // 2. Đóng khi click ra ngoài
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target) && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });

  // 3. Đóng khi phóng to màn hình Desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });
}

export function initHeaderOnScroll() {
  const header = document.querySelector('header');
  const sentinel = document.getElementById('nav-sentinel');
  if (!header || !sentinel) return;

  const observer = new IntersectionObserver(([entry]) => {
    const scrolled = !entry.isIntersecting;
    header.classList.toggle('shadow-sm', scrolled);
    header.classList.toggle('sticky', scrolled);
    header.classList.toggle('top-0', scrolled);
    header.classList.toggle('z-50', scrolled);
  });

  observer.observe(sentinel);
}

export function initToTop() {
  let btn = document.getElementById('to-top-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'to-top-btn';
    btn.setAttribute('aria-label', 'Lên đầu trang');
    btn.className = 'fixed bottom-5 right-5 hidden btn btn-primary p-3 rounded-full z-50 shadow-lg';
    btn.innerHTML = '↑';
    document.body.appendChild(btn);
  }

  window.addEventListener('scroll', () => {
    btn.classList.toggle('hidden', window.scrollY <= 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}