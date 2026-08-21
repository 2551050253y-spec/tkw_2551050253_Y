const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

function updateThemeIcon() {
    const isDark = document.documentElement.classList.contains("dark");

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Chuyển sang chế độ sáng"
            : "Chuyển sang chế độ tối"
    );
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();
});








const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const phone = document.querySelector("#dien-thoai");
        const phoneError = document.querySelector("#dien-thoai-error");
        const success = document.querySelector("#form-success");

        const phoneValue = phone.value.trim();

        phoneError.textContent = "";
        phoneError.classList.add("hidden");
        phone.removeAttribute("aria-invalid");

        const phoneRegex = /^(0|\+84)[0-9]{9}$/;

        if (!phoneRegex.test(phoneValue)) {
            phoneError.textContent =
                "Vui lòng nhập số điện thoại hợp lệ.";

            phoneError.classList.remove("hidden");
            phone.setAttribute("aria-invalid", "true");

            phone.focus();
            return;
        }

        success.classList.remove("hidden");
        contactForm.reset();
    });
}