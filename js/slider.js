export function initSlider() {
  const root = document.getElementById('cam-nhan');
  if (!root) return;

  const list = root.querySelector('ul');
  if (!list) return;

  const slides = Array.from(list.children);
  if (slides.length <= 1) return;

  // Bọc slider vào khung overflow-hidden
  let wrapper = root.querySelector('.slider-wrapper');
  if (!wrapper) {
    wrapper = document.createElement('div');
    wrapper.className = 'slider-wrapper overflow-hidden w-full relative mt-10';
    list.parentNode.insertBefore(wrapper, list);
    wrapper.appendChild(list);

    list.className = 'flex transition-transform duration-500 ease-in-out';
    slides.forEach((slide) => {
      slide.className = 'w-full flex-shrink-0 px-2';
    });
  }

  let index = 0;
  let timer = null;

  function go(next) {
    index = (next + slides.length) % slides.length;
    list.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((s, i) => s.toggleAttribute('inert', i !== index));
  }

  function start() {
    stop();
    timer = setInterval(() => go(index + 1), 4000);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  // Lắng nghe sự kiện để tự dừng khi tương tác
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  go(0);
  start();
}