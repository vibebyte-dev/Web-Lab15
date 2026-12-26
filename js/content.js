// Параллельная загрузка локальных JSON-файлов с состояниями Loading/Error/Empty/Success и Retry
import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

let loading = false;
let retryBound = false;

async function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

function showState(type, message = "") {
    const statusEl = document.getElementById("content-status");
    const retryBtn = document.getElementById("content-retry");
    const servicesEl = document.getElementById("services-list");
    const projectsEl = document.getElementById("projects-list");

    if (statusEl) {
        statusEl.classList.remove("loading", "error", "empty", "success");
        statusEl.classList.add(type);
        statusEl.hidden = type === "success";
        statusEl.textContent = message;
    }

    if (retryBtn) {
        retryBtn.hidden = type !== "error";
    }

    if (type === "error") {
        if (servicesEl) servicesEl.hidden = true;
        if (projectsEl) projectsEl.hidden = true;
    } else {
        if (servicesEl) servicesEl.hidden = false;
        if (projectsEl) projectsEl.hidden = false;
    }
}

export async function reload() {
    if (loading) return;

    const retryBtn = document.getElementById("content-retry");
    if (!retryBound && retryBtn) {
        retryBtn.addEventListener("click", reload);
        retryBound = true;
    }

    loading = true;
    if (retryBtn) retryBtn.disabled = true;

    try {
        showState("loading", "Загружаем данные портфолио...");
        const [projectsData, servicesData, reviewsData] = await loadContent();

        setServices(servicesData);
        setProjects(projectsData);
        setReviews(reviewsData);

        const isAllEmpty =
            projectsData.length === 0 &&
            servicesData.length === 0 &&
            reviewsData.length === 0;

        if (isAllEmpty) {
            showState("empty", "Локальные данные пока пусты.");
        } else {
            showState("success");
        }
    } catch (err) {
        showState("error", `Не удалось загрузить данные: ${err.message}`);
    } finally {
        loading = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}
