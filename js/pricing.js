export function initPricing() {
  const root = document.getElementById('bang-gia');
  if (!root) return;

  const formatter = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  });

  // Tự động thêm công tắc Switch nếu HTML chưa có
  let toggle = root.querySelector('[role="switch"]');
  if (!toggle) {
    const headerDiv = root.querySelector('.text-center');
    if (headerDiv) {
      const switchWrapper = document.createElement('div');
      switchWrapper.className = 'mt-6 flex items-center justify-center gap-3';
      switchWrapper.innerHTML = `
        <span class="text-sm font-medium">Theo tháng</span>
        <button type="button" role="switch" aria-checked="false" id="price-switch" class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 transition-colors dark:bg-gray-700">
          <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1"></span>
        </button>
        <span class="text-sm font-medium">Theo năm (Tiết kiệm)</span>
      `;
      headerDiv.appendChild(switchWrapper);
      toggle = switchWrapper.querySelector('[role="switch"]');
    }
  }

  // Gán data-monthly & data-yearly cho các thẻ giá
  const prices = root.querySelectorAll('.card p.text-3xl');
  prices.forEach((p, idx) => {
    if (!p.hasAttribute('data-monthly')) {
      const monthlyVal = idx === 0 ? 199000 : 499000;
      const yearlyVal = idx === 0 ? 1910000 : 4790000;
      p.setAttribute('data-monthly', monthlyVal);
      p.setAttribute('data-yearly', yearlyVal);
      p.setAttribute('data-price', '');
    }
  });

  function updatePrices(isYearly) {
    const priceEls = root.querySelectorAll('[data-price]');
    priceEls.forEach((el) => {
      const val = isYearly ? el.dataset.yearly : el.dataset.monthly;
      const periodText = isYearly ? '/ năm' : '/ tháng';
      el.childNodes[0].textContent = `${formatter.format(Number(val))} `;
      const span = el.querySelector('span');
      if (span) span.textContent = periodText;
    });
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const isChecked = toggle.getAttribute('aria-checked') === 'true';
      const nextState = !isChecked;

      toggle.setAttribute('aria-checked', String(nextState));
      const dot = toggle.querySelector('span');
      if (dot) {
        dot.classList.toggle('translate-x-6', nextState);
        dot.classList.toggle('translate-x-1', !nextState);
      }
      toggle.classList.toggle('bg-brand-600', nextState);

      updatePrices(nextState);
    });
  }
}