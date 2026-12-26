// Переключатель темы и счётчик посещений текущей вкладки

export function initTheme() {
    const themeBtn = document.querySelector(".theme-toggle");
    if (themeBtn) {
        const applyTheme = (isDark) => {
            document.body.classList.toggle("dark-theme", isDark);
            themeBtn.textContent = isDark ? "☀" : "☾";
            themeBtn.setAttribute("aria-pressed", String(isDark));
        };

        applyTheme(localStorage.getItem("theme") === "dark");

        themeBtn.addEventListener("click", () => {
            const isDark = !document.body.classList.contains("dark-theme");
            applyTheme(isDark);
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    const sessionVisitsEl = document.getElementById("session-visits");
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    if (sessionVisitsEl) {
        sessionVisitsEl.textContent = String(visits);
    }
}
