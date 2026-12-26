// Модуль динамического портфолио (поиск + Debounce, фильтры, сортировка, избранное)
import { readJsonStorage, writeJsonStorage, debounce } from "./storage.js";

const allowedCategories = ["all", "landing", "shop", "app"];
const allowedTechnologies = ["all", "HTML", "CSS", "JavaScript", "React"];
const allowedSorts = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

let projects = [];
let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let onlyFavorites = false;
let limit = 4;
let favorites = [];
let initialized = false;

function getElements() {
    return {
        listEl: document.getElementById("projects-list"),
        searchInput: document.getElementById("project-search"),
        clearSearchBtn: document.getElementById("clear-search"),
        categoryButtons: document.querySelectorAll(".category"),
        favoritesToggleBtn: document.getElementById("favorites-toggle"),
        favoritesCountEl: document.getElementById("favorites-count"),
        techSelect: document.getElementById("tech"),
        sortSelect: document.getElementById("sort"),
        countEl: document.getElementById("count"),
        emptyStateEl: document.getElementById("empty-state"),
        showMoreBtn: document.getElementById("show-more")
    };
}

function searchProjects(list, searchQuery = "") {
    const normalized = searchQuery.trim().toLowerCase();
    return list.filter(
        (project) =>
            project.title.toLowerCase().includes(normalized) ||
            project.description.toLowerCase().includes(normalized) ||
            project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
    );
}

function filterProjects(list, selectedCategory = "all") {
    return selectedCategory === "all" ? list : list.filter((p) => p.category === selectedCategory);
}

function filterByTechnology(list, selectedTechnology = "all") {
    return selectedTechnology === "all" ? list : list.filter((p) => p.technologies.includes(selectedTechnology));
}

function filterFavorites(list) {
    return onlyFavorites ? list.filter((p) => favorites.includes(p.id)) : list;
}

function sortProjects(list, selectedSort = "default") {
    const result = [...list];
    switch (selectedSort) {
        case "name-asc":
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            result.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }
    return result;
}

function saveFilters() {
    writeJsonStorage(localStorage, "filters", { category, technology, sortBy });
}

function syncFilterControls() {
    const { categoryButtons, techSelect, sortSelect, favoritesToggleBtn, favoritesCountEl } = getElements();
    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    if (techSelect) techSelect.value = technology;
    if (sortSelect) sortSelect.value = sortBy;
    if (favoritesToggleBtn) favoritesToggleBtn.setAttribute("aria-pressed", String(onlyFavorites));
    if (favoritesCountEl) favoritesCountEl.textContent = String(favorites.length);
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    writeJsonStorage(localStorage, "favorites", favorites);
    syncFilterControls();
    updateProjects();
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const isFavorite = favorites.includes(project.id);
    const heartBtn = document.createElement("button");
    heartBtn.type = "button";
    heartBtn.classList.add("favorite-btn");
    heartBtn.textContent = isFavorite ? "♥" : "♡";
    heartBtn.setAttribute("aria-pressed", String(isFavorite));
    heartBtn.setAttribute("aria-label", isFavorite ? "Убрать из избранного" : "Добавить в избранное");
    heartBtn.addEventListener("click", () => toggleFavorite(project.id));

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.classList.add("project-card__image");

    const body = document.createElement("div");
    body.classList.add("project-card__body");

    const top = document.createElement("div");
    top.classList.add("project-card__top");

    const title = document.createElement("h3");
    title.classList.add("project-card__title");
    title.textContent = project.title;

    const meta = document.createElement("div");
    meta.classList.add("project-card__meta");

    const rating = document.createElement("span");
    rating.classList.add("project-card__rating");
    rating.textContent = `★ ${project.rating}`;

    const year = document.createElement("span");
    year.classList.add("project-card__year");
    year.textContent = String(project.year);

    meta.append(rating, year);
    top.append(title, meta);

    const desc = document.createElement("p");
    desc.classList.add("project-card__desc");
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.classList.add("project-card__techs");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    body.append(top, desc, techList);
    card.append(heartBtn, img, body);
    return card;
}

export function updateProjects() {
    const { listEl, countEl, emptyStateEl, showMoreBtn } = getElements();
    if (!listEl || !countEl || !emptyStateEl || !showMoreBtn) return;

    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);
    result = sortProjects(result, sortBy);

    const visible = result.slice(0, limit);
    listEl.replaceChildren(...visible.map(createProjectCard));

    const visibleCount = Math.min(result.length, limit);
    countEl.textContent = `Найдено: ${result.length} из ${projects.length} (показано ${visibleCount})`;

    emptyStateEl.classList.toggle("hidden", result.length !== 0);
    showMoreBtn.classList.toggle("hidden", limit >= result.length);
}

export function initProjects() {
    if (initialized) return;
    initialized = true;

    const { searchInput, clearSearchBtn, categoryButtons, favoritesToggleBtn, techSelect, sortSelect, showMoreBtn } =
        getElements();
    if (!searchInput || !clearSearchBtn || !techSelect || !sortSelect || !showMoreBtn) return;

    const savedFavorites = readJsonStorage(localStorage, "favorites", []);
    favorites = Array.isArray(savedFavorites) ? savedFavorites.filter((id) => typeof id === "number") : [];

    const savedFilters = readJsonStorage(localStorage, "filters", {});
    if (allowedCategories.includes(savedFilters.category)) category = savedFilters.category;
    if (allowedTechnologies.includes(savedFilters.technology)) technology = savedFilters.technology;
    if (allowedSorts.includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;

    syncFilterControls();

    const delayedUpdate = debounce(updateProjects, 300);

    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;
        delayedUpdate();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        limit = 4;
        updateProjects();
        searchInput.focus();
    });

    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            category = btn.dataset.category;
            limit = 4;
            saveFilters();
            syncFilterControls();
            updateProjects();
        });
    });

    if (favoritesToggleBtn) {
        favoritesToggleBtn.addEventListener("click", () => {
            onlyFavorites = !onlyFavorites;
            limit = 4;
            syncFilterControls();
            updateProjects();
        });
    }

    techSelect.addEventListener("change", () => {
        technology = techSelect.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });

    sortSelect.addEventListener("change", () => {
        sortBy = sortSelect.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });

    showMoreBtn.addEventListener("click", () => {
        limit += 4;
        updateProjects();
    });
}

export function setProjects(items) {
    projects = Array.isArray(items) ? items : [];
    limit = 4;
    updateProjects();
}
