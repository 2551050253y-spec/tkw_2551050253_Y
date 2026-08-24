// =========================================================
// 1. STATE VÀ BẢNG TRA SẮP XẾP (Sorters)
// =========================================================
const state = {
    records: [],
    query: "",
    category: "all",
    status: "all",
    sort: "date-desc",
    loading: true,
    error: null
};

const sorters = {
    "date-desc": (a, b) => b.date.localeCompare(a.date),
    "date-asc": (a, b) => a.date.localeCompare(b.date),
    "amount-desc": (a, b) => b.amount - a.amount,
    "amount-asc": (a, b) => a.amount - b.amount
};

// Debounce hỗ trợ tìm kiếm không khựng UI
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

// =========================================================
// 2. KHỞI TẠO VÀ LƯU TRỮ (localStorage / Fetch JSON)
// =========================================================
async function loadRecords() {
    state.loading = true;
    render();

    try {
        const localData = localStorage.getItem("app_records");
        if (localData) {
            state.records = JSON.parse(localData);
        } else {
            await fetchRecordsFromJSON();
        }
    } catch (err) {
        state.error = `Không tải được dữ liệu: ${err.message}`;
    } finally {
        state.loading = false;
        render();
    }
}

async function fetchRecordsFromJSON() {
    const res = await fetch("./data/records.json");
    if (!res.ok) throw new Error(`Máy chủ trả về mã lỗi ${res.status}`);
    const data = await res.json();
    state.records = data;
    saveToLocalStorage();
}

function saveToLocalStorage() {
    localStorage.setItem("app_records", JSON.stringify(state.records));
}

// =========================================================
// 3. TÍNH DỮ LIỆU HIỂN THỊ (Pure Function)
// =========================================================
function visibleRecords() {
    const q = state.query.trim().toLowerCase();
    return state.records
        .filter(r => state.category === "all" || r.category === state.category)
        .filter(r => state.status === "all" || r.status === state.status)
        .filter(r => !q || r.trader.toLowerCase().includes(q) || r.id.toLowerCase().includes(q))
        .sort(sorters[state.sort] || sorters["date-desc"]);
}

// =========================================================
// 4. DỰNG DÒNG AN TOÀN (Chống XSS bằng textContent)
// =========================================================
function buildRow(record) {
    const template = document.getElementById("row-template");
    const row = template.content.firstElementChild.cloneNode(true);

    row.querySelector("[data-cell='id']").textContent = record.id;
    row.querySelector("[data-cell='trader']").textContent = record.trader;
    row.querySelector("[data-cell='category']").textContent = record.category;
    row.querySelector("[data-cell='weight']").textContent = `${record.weight.toLocaleString('vi-VN')} kg`;
    row.querySelector("[data-cell='amount']").textContent = `${Number(record.amount).toLocaleString('vi-VN')} VNĐ`;
    row.querySelector("[data-cell='date']").textContent = record.date;

    // Trạng thái Badge
    const statusEl = row.querySelector("[data-cell='status']");
    if (record.status === 'da-chot' || record.status === 'Đã chốt') {
        statusEl.textContent = 'Đã chốt';
        statusEl.className = 'px-2 py-0.5 text-xs rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400';
    } else if (record.status === 'huy') {
        statusEl.textContent = 'Đã hủy';
        statusEl.className = 'px-2 py-0.5 text-xs rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400';
    } else {
        statusEl.textContent = 'Chờ duyệt';
        statusEl.className = 'px-2 py-0.5 text-xs rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400';
    }

    // Sự kiện Xóa
    const deleteBtn = row.querySelector("[data-action='delete']");
    deleteBtn.addEventListener('click', () => {
        if (confirm(`Bạn có chắc muốn xóa bản ghi ${record.id}?`)) {
            state.records = state.records.filter(r => r.id !== record.id);
            saveToLocalStorage();
            render();
        }
    });

    return row;
}

// =========================================================
// 5. HÀM RENDER TẬP TRUNG (Render dựa trên State)
// =========================================================
function render() {
    const loadingEl = document.getElementById("state-loading");
    const errorEl = document.getElementById("state-error");
    const emptyEl = document.getElementById("state-empty");
    const dataEl = document.getElementById("state-data");
    const tbody = document.getElementById("records-tbody");

    // 1. Trạng thái Loading
    if (state.loading) {
        loadingEl.classList.remove("hidden");
        errorEl.classList.add("hidden");
        emptyEl.classList.add("hidden");
        dataEl.classList.add("hidden");
        return;
    }
    loadingEl.classList.add("hidden");

    // 2. Trạng thái Error
    if (state.error) {
        document.getElementById("error-message").textContent = state.error;
        errorEl.classList.remove("hidden");
        emptyEl.classList.add("hidden");
        dataEl.classList.add("hidden");
        return;
    }
    errorEl.classList.add("hidden");

    // 3. Trạng thái Has Data / Empty
    const list = visibleRecords();
    if (list.length === 0) {
        emptyEl.classList.remove("hidden");
        dataEl.classList.add("hidden");
    } else {
        emptyEl.classList.add("hidden");
        dataEl.classList.remove("hidden");
        // Vẽ lại toàn bộ bằng 1 lần chạm DOM
        tbody.replaceChildren(...list.map(buildRow));
    }
}

// =========================================================
// 6. KIỂM TRA DỮ LIỆU FORM (Constraint Validation API)
// =========================================================
function messageFor(field) {
    const v = field.validity;
    if (v.valueMissing) return "Vui lòng điền mục này.";
    if (v.rangeUnderflow) return `Giá trị phải lớn hơn hoặc bằng ${field.min}.`;
    return "Dữ liệu nhập chưa hợp lệ.";
}

function setupFormValidation(form) {
    const fields = form.querySelectorAll("input, select");

    const validateField = (field) => {
        const errorEl = field.nextElementSibling;
        if (!field.checkValidity()) {
            field.setAttribute("aria-invalid", "true");
            if (errorEl && errorEl.classList.contains("error-msg")) {
                errorEl.textContent = messageFor(field);
                errorEl.classList.remove("hidden");
            }
            return false;
        } else {
            field.removeAttribute("aria-invalid");
            if (errorEl && errorEl.classList.contains("error-msg")) {
                errorEl.classList.add("hidden");
            }
            return true;
        }
    };

    fields.forEach(field => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
            if (field.getAttribute("aria-invalid") === "true") validateField(field);
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let firstInvalid = null;
        let isValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
                if (!firstInvalid) firstInvalid = field;
            }
        });

        if (!isValid) {
            firstInvalid?.focus(); // Đưa tiêu điểm về ô lỗi đầu tiên
            return;
        }

        // Tạo bản ghi mới
        const newRecord = {
            id: `PC-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(100 + Math.random() * 900)}`,
            trader: document.getElementById("form-trader").value.trim(),
            category: document.getElementById("form-category").value,
            weight: Number(document.getElementById("form-weight").value),
            amount: Number(document.getElementById("form-amount").value),
            status: document.getElementById("form-status").value,
            date: new Date().toISOString().split("T")[0]
        };

        state.records.unshift(newRecord);
        saveToLocalStorage();
        render();

        form.reset();
        fields.forEach(f => f.removeAttribute("aria-invalid"));
        alert("Thêm đơn hàng mới thành công!");
    });
}

// =========================================================
// 7. SỰ KIỆN KHỞI TẠO (Event Listeners)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    loadRecords();

    // Gán các sự kiện bộ lọc -> Cập nhật State -> Gọi render()
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.addEventListener("input", debounce((e) => {
            state.query = e.target.value;
            render();
        }, 300));
    }

    document.getElementById("category-filter")?.addEventListener("change", (e) => {
        state.category = e.target.value;
        render();
    });

    document.getElementById("status-filter")?.addEventListener("change", (e) => {
        state.status = e.target.value;
        render();
    });

    document.getElementById("sort-filter")?.addEventListener("change", (e) => {
        state.sort = e.target.value;
        render();
    });

    // Nút khôi phục dữ liệu mẫu
    document.getElementById("reset-data-btn")?.addEventListener("click", async () => {
        if (confirm("Khôi phục lại danh sách 30 đơn hàng mẫu ban đầu?")) {
            localStorage.removeItem("app_records");
            await loadRecords();
        }
    });

    // Setup Form
    const addForm = document.getElementById("add-record-form");
    if (addForm) setupFormValidation(addForm);
});