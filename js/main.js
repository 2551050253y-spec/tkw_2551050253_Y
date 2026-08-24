
// js/main.js
import { initNav, initHeaderOnScroll, initToTop } from './nava.js';
import { initTheme } from './theme.js';
import { initFaq } from './faq.js';
import { initPricing } from './pricing.js';
import { initSlider } from './slider.js';
import { initReveal } from './reveal.js';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeaderOnScroll();
  initToTop();
  initTheme();
  initFaq();
  initPricing();
  initSlider();
  initReveal();
  initContactForm();
});

function initContactForm() {
  const contactForm = document.querySelector("#contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const phone = document.querySelector("#dien-thoai");
    const phoneError = document.querySelector("#dien-thoai-error");
    const success = document.querySelector("#form-success");

    if (!phone || !phoneError) return;

    const phoneValue = phone.value.trim();

    phoneError.textContent = "";
    phoneError.classList.add("hidden");
    phone.removeAttribute("aria-invalid");

    const phoneRegex = /^(0|\+84)[0-9]{9}$/;

    if (!phoneRegex.test(phoneValue)) {
      phoneError.textContent = "Vui lòng nhập số điện thoại hợp lệ.";
      phoneError.classList.remove("hidden");
      phone.setAttribute("aria-invalid", "true");
      phone.focus();
      return;
    }

    if (success) success.classList.remove("hidden");
    contactForm.reset();
  });
}