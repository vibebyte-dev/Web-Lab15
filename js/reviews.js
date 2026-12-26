// Модуль слайдера отзывов с защитой от пустого массива и дублирования таймеров (ЛР №14–15)

let reviews = [];
let currentIndex = 0;
let intervalId = null;
let initialized = false;

function renderReview() {
    const card = document.getElementById("review-card");
    const textEl = document.getElementById("review-text");
    const authorEl = document.getElementById("review-author");
    const roleEl = document.getElementById("review-role");
    const avatarEl = document.getElementById("review-avatar");
    const counterEl = document.getElementById("review-counter");
    const prevBtn = document.getElementById("prev-review");
    const nextBtn = document.getElementById("next-review");

    if (!textEl || !authorEl || !roleEl || !counterEl) return;

    if (reviews.length === 0) {
        if (card) card.hidden = true;
        counterEl.textContent = "00 / 00";
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        return;
    }

    if (card) card.hidden = false;
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    const item = reviews[currentIndex];
    textEl.textContent = item.text;
    authorEl.textContent = item.author;
    roleEl.textContent = item.role;
    if (avatarEl) avatarEl.textContent = item.avatar;
    counterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderReview();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderReview();
}

function startSlider() {
    if (intervalId !== null || reviews.length <= 1) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

export function initReviews() {
    if (initialized) return;
    initialized = true;

    const sliderContainer = document.querySelector(".reviews-slider");
    const prevBtn = document.getElementById("prev-review");
    const nextBtn = document.getElementById("next-review");

    if (prevBtn) prevBtn.addEventListener("click", prevSlide);
    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (sliderContainer) {
        sliderContainer.addEventListener("mouseenter", stopSlider);
        sliderContainer.addEventListener("mouseleave", startSlider);
    }
}

export function setReviews(items) {
    stopSlider();
    reviews = Array.isArray(items) ? items : [];
    currentIndex = 0;
    renderReview();
    startSlider();
}
