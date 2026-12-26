// Модуль FAQ-аккордеона

export function initFAQ() {
    const faqButtons = document.querySelectorAll(".faq-question");
    faqButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const answer = item ? item.querySelector(".faq-answer") : null;
            const icon = button.querySelector("span");
            const expanded = button.getAttribute("aria-expanded") === "true";
            const nextExpanded = !expanded;

            button.setAttribute("aria-expanded", String(nextExpanded));
            if (answer) answer.hidden = !nextExpanded;
            if (icon) icon.textContent = nextExpanded ? "－" : "＋";
        });
    });
}
