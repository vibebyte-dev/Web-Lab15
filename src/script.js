// Growing Landing — общий файл JavaScript (подключён на index.html и about.html)
// Основа из ЛР №6 + реализация ЛР №12 (методы массивов и динамическое портфолио)

console.log('Growing Landing: JavaScript подключён');

// =========================================================
// ЧАСТЬ 1. Базовая логика из ЛР №6 (страница about.html)
// =========================================================

// Задание 1 (ЛР №6). Динамическая страница «Обо мне»
const profileName = "Кутман";            // string
const profileRole = "веб-разработчик";   // string
const profileCity = "Бишкек";            // string
const profileAge = 18;                   // number
const isStudent = true;                  // boolean

const nameElement = document.querySelector('#profile-name');
if (nameElement) {
    nameElement.textContent = profileName;
}

const roleElement = document.querySelector('#profile-role');
if (roleElement) {
    roleElement.textContent = profileRole;
}

const cityElement = document.querySelector('#profile-city');
if (cityElement) {
    cityElement.textContent = '📍 ' + profileCity;
}

const ageElement = document.querySelector('#profile-age');
if (ageElement) {
    ageElement.textContent = profileAge + ' лет';
}

const statusElement = document.querySelector('#profile-status');
if (statusElement) {
    statusElement.textContent = isStudent ? 'Студент' : 'Не студент';
}

// Задание 2 (ЛР №6). Статистика и вычисления
let completedProjects = 5;
let newProjects = 2;
const studyMonths = 5;
const hoursPerWeek = 6;
const totalReviews = 14;

let totalProjects = completedProjects + newProjects;
let projectsLeftThisWeek = totalProjects - 3;
let totalPracticeHours = hoursPerWeek * studyMonths * 4;
let averagePerMonth = totalProjects / studyMonths;
let reviewsRemainder = totalReviews % 5;

totalProjects += 2;
totalProjects -= 1;
totalProjects++;
totalProjects--;

const newProjectsText = "2";
const newProjectsNumber = Number(newProjectsText);
const studyMonthsAsString = String(studyMonths);

const statCompleted = document.querySelector('#stat-completed');
if (statCompleted) statCompleted.textContent = completedProjects;

const statNew = document.querySelector('#stat-new');
if (statNew) statNew.textContent = newProjects;

const statTotal = document.querySelector('#stat-total');
if (statTotal) statTotal.textContent = totalProjects;

const statMonths = document.querySelector('#stat-months');
if (statMonths) statMonths.textContent = studyMonths;

const statAverage = document.querySelector('#stat-average');
if (statAverage) statAverage.textContent = averagePerMonth.toFixed(1);

const statRemainder = document.querySelector('#stat-remainder');
if (statRemainder) statRemainder.textContent = reviewsRemainder;

// Задание 3 (ЛР №6). Строки и описание профиля
const siteName = "Growing Landing";
const nameLength = profileName.length;
const siteNameUpper = siteName.toUpperCase();
const roleLower = profileRole.toLowerCase();
const sentenceConcat = "Меня зовут " + profileName + ", я " + profileRole + ".";
const sentenceTemplate = `Я ${profileName}, мне ${profileAge} лет, изучаю веб-разработку на проекте ${siteName}.`;

const bioElement = document.querySelector('#profile-bio');
if (bioElement) {
    bioElement.textContent = sentenceTemplate;
}

const nameLengthElement = document.querySelector('#name-length');
if (nameLengthElement) nameLengthElement.textContent = `Длина имени «${profileName}»: ${nameLength}`;

const siteNameUpperElement = document.querySelector('#site-name-upper');
if (siteNameUpperElement) siteNameUpperElement.textContent = `Проект: ${siteNameUpper}`;

const roleLowerElement = document.querySelector('#role-lower');
if (roleLowerElement) roleLowerElement.textContent = `Профессия: ${roleLower}`;

const sentenceConcatElement = document.querySelector('#sentence-concat');
if (sentenceConcatElement) sentenceConcatElement.textContent = sentenceConcat;

const sentenceTemplateElement = document.querySelector('#sentence-template');
if (sentenceTemplateElement) sentenceTemplateElement.textContent = sentenceTemplate;

// Задание 4 (ЛР №6). Проверка типов и диагностика
const concatMix = "5" + 2;
const numberMix = Number("5") + 2;
const notANumber = Number("Привет");

const diagTypeofName = document.querySelector('#diag-typeof-name');
if (diagTypeofName) diagTypeofName.textContent = `typeof имени: ${typeof profileName}`;

const diagTypeofAge = document.querySelector('#diag-typeof-age');
if (diagTypeofAge) diagTypeofAge.textContent = `typeof возраста: ${typeof profileAge}`;

const diagTypeofStudent = document.querySelector('#diag-typeof-student');
if (diagTypeofStudent) diagTypeofStudent.textContent = `typeof статуса: ${typeof isStudent}`;

const diagConcatElement = document.querySelector('#diag-concat-result');
if (diagConcatElement) diagConcatElement.textContent = `"5" + 2 = ${concatMix} (строка + число = склейка текста)`;

const diagNumberElement = document.querySelector('#diag-number-result');
if (diagNumberElement) diagNumberElement.textContent = `Number("5") + 2 = ${numberMix} (оба значения — числа)`;

const diagNaNElement = document.querySelector('#diag-nan-result');
if (diagNaNElement) diagNaNElement.textContent = `Number("Привет") = ${notANumber} (текст нельзя превратить в число)`;

// Диагностика ЛР №6 выводится в консоль на странице about.html
if (nameElement) {
    console.log('ЛР №6 — остаток задач на неделе:', projectsLeftThisWeek, '| часов практики:', totalPracticeHours);
    console.log('ЛР №6 — Number("2") + completedProjects:', newProjectsNumber + completedProjects);
    console.log('ЛР №6 — String(studyMonths):', studyMonthsAsString, '| typeof:', typeof studyMonthsAsString);
}

// =========================================================
// ЧАСТЬ 1.5. Тема, FAQ, SessionStorage и автослайдер отзывов (ЛР №14)
// =========================================================

// Безопасное чтение JSON из Web Storage
function readJsonStorage(storage, key, fallback) {
    try {
        const raw = storage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

// Задание 03. Переключатель темы с сохранением в localStorage
const themeBtn = document.querySelector(".theme-toggle");
if (themeBtn) {
    function applyTheme(isDark) {
        document.body.classList.toggle("dark-theme", isDark);
        themeBtn.textContent = isDark ? "☀" : "☾";
        themeBtn.setAttribute("aria-pressed", String(isDark));
    }

    applyTheme(localStorage.getItem("theme") === "dark");

    themeBtn.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark-theme");
        applyTheme(isDark);
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

// Задание 06. SessionStorage — счётчик загрузок в текущей вкладке
const sessionVisitsEl = document.getElementById("session-visits");
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
if (sessionVisitsEl) {
    sessionVisitsEl.textContent = String(visits);
}
console.log("ЛР №14 (sessionStorage visits):", visits);

// FAQ-аккордеон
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

// Задания 09–10. Слайдер отзывов с автопрокруткой и паузой при наведении
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        avatar: "АМ"
    },
    {
        text: "«Удобная фильтрация проектов и понятная форма обратной связи с маской телефона.»",
        author: "Тимур К.",
        role: "Однокурсник по курсу веб-разработки",
        avatar: "ТК"
    },
    {
        text: "«Сохранение темы и избранных проектов после перезагрузки работает чётко.»",
        author: "Айдана С.",
        role: "Учебный отзыв (вымышленный)",
        avatar: "АС"
    }
];

const sliderContainer = document.querySelector(".reviews-slider");
const reviewTextEl = document.getElementById("review-text");
const reviewAuthorEl = document.getElementById("review-author");
const reviewRoleEl = document.getElementById("review-role");
const reviewAvatarEl = document.getElementById("review-avatar");
const reviewCounterEl = document.getElementById("review-counter");
const prevReviewBtn = document.getElementById("prev-review");
const nextReviewBtn = document.getElementById("next-review");

if (sliderContainer && reviewTextEl && reviewAuthorEl && reviewRoleEl && reviewCounterEl && prevReviewBtn && nextReviewBtn) {
    let currentReviewIndex = 0;
    let sliderIntervalId = null;

    function renderReview(index) {
        const item = reviews[index];
        reviewTextEl.textContent = item.text;
        reviewAuthorEl.textContent = item.author;
        reviewRoleEl.textContent = item.role;
        if (reviewAvatarEl) reviewAvatarEl.textContent = item.avatar;
        reviewCounterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
    }

    function nextSlide() {
        currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
        renderReview(currentReviewIndex);
    }

    function prevSlide() {
        currentReviewIndex = (currentReviewIndex - 1 + reviews.length) % reviews.length;
        renderReview(currentReviewIndex);
    }

    function startSlider() {
        if (sliderIntervalId !== null) return;
        sliderIntervalId = setInterval(nextSlide, 5000);
    }

    function stopSlider() {
        clearInterval(sliderIntervalId);
        sliderIntervalId = null;
    }

    prevReviewBtn.addEventListener("click", prevSlide);
    nextReviewBtn.addEventListener("click", nextSlide);
    sliderContainer.addEventListener("mouseenter", stopSlider);
    sliderContainer.addEventListener("mouseleave", startSlider);

    renderReview(currentReviewIndex);
    startSlider();
}

// Универсальная функция debounce (Задание 11)
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

// =========================================================
// ЧАСТЬ 2. Лабораторные работы №12–14 — Динамическое портфолио, поиск и избранное
// =========================================================

// Задание 01. Массив проектов (12 объектов: по 4 landing, shop и app)
// В категории landing намеренно нет React для проверки Empty State
const projects = [
    {
        id: 1,
        title: "Coffee House",
        description: "Лендинг для локальной кофейни с меню, картой и формой бронирования столиков.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "public/images/project-1.svg"
    },
    {
        id: 2,
        title: "Travel Kyrgyz",
        description: "Промо-сайт туристических маршрутов по горам и озёрам Кыргызстана.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "public/images/project-2.svg"
    },
    {
        id: 3,
        title: "FitStart Studio",
        description: "Одностраничный сайт фитнес-клуба с расписанием тренировок и тарифами.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "public/images/project-3.svg"
    },
    {
        id: 4,
        title: "Design Conf 2026",
        description: "Афиша ежегодной конференции веб-дизайнеров со спикерами и программой.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "public/images/project-4.svg"
    },
    {
        id: 5,
        title: "Smart Shop",
        description: "Интернет-магазин гаджетов и аксессуаров с каталогом и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "public/images/project-5.svg"
    },
    {
        id: 6,
        title: "Eco Market",
        description: "Онлайн-витрина фермерских продуктов с выбором веса и доставкой.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2026,
        image: "public/images/project-6.svg"
    },
    {
        id: 7,
        title: "Book Store",
        description: "Магазин технической литературы и книг по программированию.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "public/images/project-7.svg"
    },
    {
        id: 8,
        title: "Sneaker Drop",
        description: "Каталог лимитированных кроссовок с выбором размеров и отзывами.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2023,
        image: "public/images/project-8.svg"
    },
    {
        id: 9,
        title: "Task Manager",
        description: "Веб-приложение для планирования задач, дедлайнов и командной работы.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "public/images/project-9.svg"
    },
    {
        id: 10,
        title: "Budget Tracker",
        description: "Учёт личных доходов и расходов с категориями и месячной сводкой.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2025,
        image: "public/images/project-10.svg"
    },
    {
        id: 11,
        title: "Weather Board",
        description: "Интерактивный прогноз погоды по городам с почасовой температурой.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "public/images/project-11.svg"
    },
    {
        id: 12,
        title: "Quiz Builder",
        description: "Конструктор учебных тестов с подсчётом баллов и таймером.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "public/images/project-12.svg"
    }
];

// Задание 04. Названия проектов — map() возвращает новый массив строк без изменения projects
const projectTitles = projects.map((project) => project.title);
console.log("04. Названия проектов:", projectTitles);

// Задание 05. Проект по ID — find() возвращает первый подходящий объект или undefined
const foundProject = projects.find((project) => project.id === 3);
console.log("05. Проект с id = 3:", foundProject);

const missingProject = projects.find((project) => project.id === 999);
console.log("05. Проект с id = 999:", missingProject);
// Нельзя обращаться напрямую к missingProject.title, так как при undefined возникнет TypeError
if (missingProject) {
    console.log("05. Найден проект:", missingProject.title);
} else {
    console.log("05. Проект с id = 999 не найден (результат undefined).");
}

// Задание 06. Проверка технологии — some() + includes() возвращают boolean
const hasReact = projects.some((project) => project.technologies.includes("React"));
const hasPython = projects.some((project) => project.technologies.includes("Python"));
console.log("06. Есть ли проект с React:", hasReact);
console.log("06. Есть ли проект с Python:", hasPython);

// Задания 03–04 (ЛР №13). Поиск проектов по названию, описанию и технологиям
function searchProjects(projectsList, searchQuery = "") {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return projectsList.filter((project) =>
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
}

console.log("ЛР №13 (поиск, пустой запрос):", searchProjects(projects, "").length);
console.log("ЛР №13 (поиск по описанию «кофейн»):", searchProjects(projects, "кофейн").map((p) => p.title));
console.log("ЛР №13 (поиск по технологии « REACT »):", searchProjects(projects, " REACT ").map((p) => p.title));
console.log("ЛР №13 (поиск «python»):", searchProjects(projects, "python").length);

// Задание 01 (ЛР №14). Преобразование массива projects в JSON и обратно
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("ЛР №14 (JSON):", typeof jsonProjects, restoredProjects.length);

// Элементы DOM раздела портфолио на index.html
const projectsListEl = document.getElementById("projects-list");
const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");
const categoryButtons = document.querySelectorAll(".category");
const favoritesToggleBtn = document.getElementById("favorites-toggle");
const favoritesCountEl = document.getElementById("favorites-count");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const countEl = document.getElementById("count");
const emptyStateEl = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");

if (projectsListEl && searchInput && clearSearchBtn && techSelect && sortSelect && countEl && emptyStateEl && showMoreBtn) {
    // Задания 04, 07, 08 (ЛР №14) + ЛР №12–13. Единое состояние приложения
    const allowedCategories = ["all", "landing", "shop", "app"];
    const allowedTechnologies = ["all", "HTML", "CSS", "JavaScript", "React"];
    const allowedSorts = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

    let query = "";
    let category = "all";
    let technology = "all";
    let sortBy = "default";
    let onlyFavorites = false;
    let limit = 4;

    // Восстановление избранных ID из localStorage
    const savedFavorites = readJsonStorage(localStorage, "favorites", []);
    let favorites = Array.isArray(savedFavorites)
        ? savedFavorites.filter((id) => typeof id === "number")
        : [];

    // Восстановление фильтров и сортировки из localStorage
    const savedFilters = readJsonStorage(localStorage, "filters", {});
    if (allowedCategories.includes(savedFilters.category)) category = savedFilters.category;
    if (allowedTechnologies.includes(savedFilters.technology)) technology = savedFilters.technology;
    if (allowedSorts.includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;

    function saveFilters() {
        localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
    }

    function syncFilterControls() {
        categoryButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.category === category);
        });
        techSelect.value = technology;
        sortSelect.value = sortBy;
        if (favoritesToggleBtn) {
            favoritesToggleBtn.setAttribute("aria-pressed", String(onlyFavorites));
        }
        if (favoritesCountEl) {
            favoritesCountEl.textContent = String(favorites.length);
        }
    }

    function toggleFavorite(id) {
        if (favorites.includes(id)) {
            favorites = favorites.filter((item) => item !== id);
        } else {
            favorites.push(id);
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
        syncFilterControls();
        updateProjects();
    }

    function filterFavorites(items) {
        return onlyFavorites ? items.filter((p) => favorites.includes(p.id)) : items;
    }

    // Задание 07. Создание DOM-карточки проекта через createElement и appendChild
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

        meta.appendChild(rating);
        meta.appendChild(year);
        top.appendChild(title);
        top.appendChild(meta);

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

        body.appendChild(top);
        body.appendChild(desc);
        body.appendChild(techList);

        card.appendChild(heartBtn);
        card.appendChild(img);
        card.appendChild(body);

        return card;
    }

    // Задание 08. Динамический вывод карточек с параметром по умолчанию limit = 4
    function renderProjects(projectsList, currentLimit = 4) {
        projectsListEl.textContent = "";

        const visibleProjects = projectsList.slice(0, currentLimit);
        visibleProjects.forEach((project) => {
            const card = createProjectCard(project);
            projectsListEl.appendChild(card);
        });
    }

    // Задание 09. Фильтрация проектов по категории
    function filterProjects(projectsList, selectedCategory = "all") {
        if (selectedCategory === "all") {
            return projectsList;
        }
        return projectsList.filter((project) => project.category === selectedCategory);
    }

    // Задание 10. Фильтрация проектов по технологии
    function filterByTechnology(projectsList, selectedTechnology = "all") {
        if (selectedTechnology === "all") {
            return projectsList;
        }
        return projectsList.filter((project) => project.technologies.includes(selectedTechnology));
    }

    // Задание 11. Сортировка копии массива (Spread сохраняет исходный порядок projects)
    function sortProjects(projectsList, selectedSort = "default") {
        const result = [...projectsList];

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

    // Задание 12. Обновление счётчика найденных и отображаемых проектов
    function updateCounter(count) {
        const visibleCount = Math.min(count, limit);
        countEl.textContent = `Найдено: ${count} из ${projects.length} (показано ${visibleCount})`;
    }

    // Задание 14. Управление пустым состоянием и видимостью кнопки «Показать ещё»
    function updateEmptyState(filteredProjects) {
        const isEmpty = filteredProjects.length === 0;

        emptyStateEl.classList.toggle("hidden", !isEmpty);
        showMoreBtn.classList.toggle("hidden", limit >= filteredProjects.length);
    }

    // Единая функция обновления интерфейса (поиск + избранное + фильтры + сортировка)
    function updateProjects() {
        let result = searchProjects(projects, query);
        result = filterProjects(result, category);
        result = filterByTechnology(result, technology);
        result = filterFavorites(result);
        result = sortProjects(result, sortBy);

        renderProjects(result, limit);
        updateCounter(result.length);
        updateEmptyState(result);
    }

    // Постепенная подгрузка карточек (+4)
    function showMore() {
        limit += 4;
        updateProjects();
    }

    // Задание 11 (ЛР №14). Поиск с Debounce 300 мс (создаётся один раз)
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

    showMoreBtn.addEventListener("click", showMore);

    syncFilterControls();
    updateProjects();
}

// =========================================================
// ЧАСТЬ 3. Лабораторная работа №13 — Формы, RegExp, валидация и маска
// =========================================================

const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const phoneInput = document.getElementById("contact-phone");
const serviceSelect = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");
const messageCounter = document.getElementById("message-counter");
const agreeCheckbox = document.getElementById("contact-agree");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const serviceError = document.getElementById("service-error");
const messageError = document.getElementById("message-error");
const agreeError = document.getElementById("agree-error");
const formFeedback = document.getElementById("form-feedback");

if (
    contactForm &&
    nameInput &&
    emailInput &&
    phoneInput &&
    serviceSelect &&
    messageInput &&
    messageCounter &&
    agreeCheckbox &&
    nameError &&
    emailError &&
    phoneError &&
    serviceError &&
    messageError &&
    agreeError &&
    formFeedback
) {
    // Регулярные выражения для проверки имени, email и номера (+996)
    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRe = /^\+996\d{9}$/;

    // Отображение результата валидации рядом с полем (без innerHTML)
    function showResult(input, errorEl, message) {
        errorEl.textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    // Задание 08. Валидация имени (trim, длина 2–50, буквы/пробел/дефис)
    function validateName() {
        const value = nameInput.value.trim();
        let message = "";

        if (value.length === 0) {
            message = "Введите ваше имя";
        } else if (value.length < 2) {
            message = "Имя должно содержать минимум 2 символа";
        } else if (value.length > 50) {
            message = "Имя не должно превышать 50 символов";
        } else if (!nameRe.test(value)) {
            message = "Допустимы только буквы, пробел и дефис";
        }

        return showResult(nameInput, nameError, message);
    }

    // Задание 09. Валидация email
    function validateEmail() {
        const value = emailInput.value.trim();
        let message = "";

        if (value === "") {
            message = "Введите email";
        } else if (!emailRe.test(value)) {
            message = "Введите корректный email";
        }

        return showResult(emailInput, emailError, message);
    }

    // Задание 10. Валидация телефона (+996 и 9 цифр)
    function validatePhone() {
        const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
        let message = "";

        if (cleaned === "") {
            message = "Введите номер телефона";
        } else if (!phoneRe.test(cleaned)) {
            message = "Введите номер в формате +996 (700) 123-456";
        }

        return showResult(phoneInput, phoneError, message);
    }

    // Задание 12. Валидация услуги, сообщения (10–500) и согласия
    function validateService() {
        const valid = serviceSelect.value !== "";
        return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу");
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        let message = "";

        if (value.length === 0) {
            message = "Введите сообщение";
        } else if (value.length < 10) {
            message = "Сообщение должно содержать минимум 10 символов";
        } else if (value.length > 500) {
            message = "Сообщение не должно превышать 500 символов";
        }

        return showResult(messageInput, messageError, message);
    }

    function validateAgreement() {
        return showResult(
            agreeCheckbox,
            agreeError,
            agreeCheckbox.checked ? "" : "Необходимо согласие на обработку данных"
        );
    }

    function updateMessageCounter() {
        messageCounter.textContent = `${messageInput.value.length} / 500`;
    }

    // Задание 11. Маска ввода телефона +996 (XXX) XXX-XXX
    function formatPhoneMask(rawValue) {
        let digits = rawValue.replace(/\D/g, "");
        if (digits.startsWith("996")) {
            digits = digits.slice(3);
        }
        digits = digits.slice(0, 9);

        let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
        return result;
    }

    phoneInput.addEventListener("input", () => {
        phoneInput.value = formatPhoneMask(phoneInput.value);
        if (phoneInput.classList.contains("invalid") || phoneInput.classList.contains("valid")) {
            validatePhone();
        }
    });

    // Обработка Backspace на разделителях и в начале префикса "+996 ("
    phoneInput.addEventListener("keydown", (event) => {
        if (event.key !== "Backspace") return;
        const start = phoneInput.selectionStart;
        const end = phoneInput.selectionEnd;
        if (start === null || start !== end || start === 0) return;

        const val = phoneInput.value;
        if (start <= 6) {
            const restDigits = val.slice(6).replace(/\D/g, "");
            if (!restDigits) {
                event.preventDefault();
                phoneInput.value = "";
            }
            return;
        }

        if (/\D/.test(val[start - 1])) {
            event.preventDefault();
            let digitIdx = start - 1;
            while (digitIdx > 6 && /\D/.test(val[digitIdx - 1])) {
                digitIdx--;
            }
            if (digitIdx > 6) {
                const nextRaw = val.slice(0, digitIdx - 1) + val.slice(start);
                phoneInput.value = formatPhoneMask(nextRaw);
                if (phoneInput.classList.contains("invalid") || phoneInput.classList.contains("valid")) {
                    validatePhone();
                }
            }
        }
    });

    // Задание 05 (ЛР №14). Восстановление и сохранение черновика сообщения
    const savedDraft = localStorage.getItem("draft");
    if (savedDraft !== null) {
        messageInput.value = savedDraft;
    }

    // Счётчик символов, сохранение черновика и живая перепроверка полей
    messageInput.addEventListener("input", () => {
        localStorage.setItem("draft", messageInput.value);
        updateMessageCounter();
        if (messageInput.classList.contains("invalid") || messageInput.classList.contains("valid")) {
            validateMessage();
        }
    });

    nameInput.addEventListener("blur", validateName);
    nameInput.addEventListener("input", () => {
        if (nameInput.classList.contains("invalid") || nameInput.classList.contains("valid")) {
            validateName();
        }
    });

    emailInput.addEventListener("blur", validateEmail);
    emailInput.addEventListener("input", () => {
        if (emailInput.classList.contains("invalid") || emailInput.classList.contains("valid")) {
            validateEmail();
        }
    });

    phoneInput.addEventListener("blur", validatePhone);
    serviceSelect.addEventListener("change", validateService);
    messageInput.addEventListener("blur", validateMessage);
    agreeCheckbox.addEventListener("change", validateAgreement);

    // Сбрасываем старое итоговое сообщение при исправлении любого поля
    contactForm.addEventListener("input", () => {
        if (formFeedback.classList.contains("is-error")) {
            formFeedback.textContent = "";
            formFeedback.className = "form-feedback";
        }
    });
    contactForm.addEventListener("change", () => {
        if (formFeedback.classList.contains("is-error")) {
            formFeedback.textContent = "";
            formFeedback.className = "form-feedback";
        }
    });

    function clearFormValidationState() {
        const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreeCheckbox];
        const errors = [nameError, emailError, phoneError, serviceError, messageError, agreeError];

        fields.forEach((field) => {
            field.classList.remove("valid", "invalid");
            field.removeAttribute("aria-invalid");
        });
        errors.forEach((errorEl) => {
            errorEl.textContent = "";
        });
    }

    // Задания 12–14 (ЛР №14). Асинхронная имитация отправки формы через Promise и состояния UI
    const sendBtn = document.getElementById("send-btn");
    const statusBox = document.getElementById("form-status");
    const statusSpinner = statusBox ? statusBox.querySelector(".spinner") : null;
    const statusText = document.getElementById("status-text");

    function setState(type, message = "") {
        if (!statusBox || !statusText || !sendBtn) return;
        statusBox.classList.remove("loading", "success", "error");
        statusBox.classList.add(type);
        statusBox.hidden = false;
        if (statusSpinner) statusSpinner.hidden = type !== "loading";
        statusText.textContent = message;
        sendBtn.disabled = type === "loading";
    }

    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve("Заявка принята! Мы скоро свяжемся с вами.");
                else reject(new Error("Ошибка отправки. Данные сохранены — попробуйте ещё раз."));
            }, 2000);
        });
    }

    let sending = false;

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            formFeedback.textContent = "Исправьте ошибки в форме перед отправкой.";
            formFeedback.className = "form-feedback is-error";
            return;
        }

        const data = Object.fromEntries(new FormData(contactForm));
        console.log("ЛР №14 — данные формы (FormData):", data);

        sending = true;
        formFeedback.textContent = "";
        formFeedback.className = "form-feedback";
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(Math.random() > 0.3);
            contactForm.reset();
            clearFormValidationState();
            updateMessageCounter();
            localStorage.removeItem("draft");
            setState("success", result);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            if (sendBtn) sendBtn.disabled = false;
        }
    });

    // Задание 14. Связь карточек услуг с формой обратной связи
    const orderButtons = document.querySelectorAll(".order-btn");
    orderButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedService = button.dataset.service;
            if (!selectedService) return;

            serviceSelect.value = selectedService;
            const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
            const serviceText = selectedOption ? selectedOption.text : "";

            if (serviceText) {
                messageInput.value = `Здравствуйте! Хочу заказать: ${serviceText}.`;
                localStorage.setItem("draft", messageInput.value);
                updateMessageCounter();
                validateMessage();
            }
            validateService();
            if (formFeedback.classList.contains("is-error")) {
                formFeedback.textContent = "";
                formFeedback.className = "form-feedback";
            }

            contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
            nameInput.focus({ preventScroll: true });
        });
    });

    updateMessageCounter();
}
