// Раздел Blog: JSONPlaceholder posts, users, поиск, фильтр автора, Show More и комментарии
import { requestJSON } from "./api.js";
import { debounce } from "./storage.js";

const API_BASE = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

let posts = [];
let users = [];
let query = "";
let authorId = "all";
let limit = PAGE_SIZE;
let loadingBlog = false;
let initialized = false;
const loadingCommentsSet = new Set();

function filterPosts() {
    const normalized = query.trim().toLowerCase();
    return posts.filter(
        (post) =>
            post.title.toLowerCase().includes(normalized) &&
            (authorId === "all" || post.userId === Number(authorId))
    );
}

function showBlogStatus(type, message = "") {
    const statusEl = document.getElementById("blog-status");
    const retryBtn = document.getElementById("blog-retry");
    const listEl = document.getElementById("blog-list");
    const moreBtn = document.getElementById("blog-more");

    if (statusEl) {
        statusEl.classList.remove("loading", "error", "empty", "success");
        statusEl.classList.add(type);
        statusEl.hidden = type === "success";
        statusEl.textContent = message;
    }
    if (retryBtn) retryBtn.hidden = type !== "error";
    if (type === "error") {
        if (listEl) listEl.hidden = true;
        if (moreBtn) moreBtn.hidden = true;
    } else if (listEl) {
        listEl.hidden = false;
    }
}

function fillAuthorSelect() {
    const select = document.getElementById("blog-author");
    if (!select) return;

    const options = [new Option("Все авторы", "all")];
    users.forEach((user) => {
        options.push(new Option(user.name, String(user.id)));
    });
    select.replaceChildren(...options);
    select.value = authorId;
}

function renderCommentsList(container, comments) {
    if (comments.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("comment-status");
        empty.textContent = "Комментариев пока нет.";
        container.replaceChildren(empty);
        return;
    }

    const nodes = comments.map((comment) => {
        const item = document.createElement("div");
        item.classList.add("comment-item");

        const name = document.createElement("strong");
        name.textContent = comment.name;

        const body = document.createElement("p");
        body.textContent = comment.body;

        item.append(name, body);
        return item;
    });
    container.replaceChildren(...nodes);
}

async function handleCommentsToggle(postId, btn, commentsWrap) {
    if (!commentsWrap.hidden) {
        commentsWrap.hidden = true;
        btn.textContent = "Читать подробнее";
        return;
    }

    if (loadingCommentsSet.has(postId)) return;

    commentsWrap.hidden = false;
    btn.textContent = "Скрыть комментарии";

    if (commentsWrap.dataset.loaded === "true") return;

    loadingCommentsSet.add(postId);
    const status = document.createElement("p");
    status.classList.add("comment-status");
    status.textContent = "Загружаем комментарии...";
    commentsWrap.replaceChildren(status);

    try {
        const comments = await requestJSON(`${API_BASE}/posts/${postId}/comments`);
        renderCommentsList(commentsWrap, comments);
        commentsWrap.dataset.loaded = "true";
    } catch (err) {
        const errText = document.createElement("p");
        errText.classList.add("comment-status", "error");
        errText.textContent = `Ошибка загрузки комментариев: ${err.message}`;

        const retry = document.createElement("button");
        retry.type = "button";
        retry.classList.add("button", "button-outline", "comment-retry-btn");
        retry.textContent = "Повторить";
        retry.addEventListener("click", () => {
            commentsWrap.hidden = true;
            handleCommentsToggle(postId, btn, commentsWrap);
        });

        commentsWrap.replaceChildren(errText, retry);
    } finally {
        loadingCommentsSet.delete(postId);
    }
}

function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.classList.add("blog-card");

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.classList.add("blog-card__body");
    body.textContent = post.body;

    const meta = document.createElement("p");
    meta.classList.add("blog-card__author");
    meta.textContent = author?.name ?? "Неизвестный автор";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.classList.add("button", "button-outline", "blog-more-btn");
    btn.textContent = "Читать подробнее";

    const commentsWrap = document.createElement("div");
    commentsWrap.classList.add("blog-comments");
    commentsWrap.hidden = true;

    btn.addEventListener("click", () => handleCommentsToggle(post.id, btn, commentsWrap));

    card.append(title, body, meta, btn, commentsWrap);
    return card;
}

function renderBlog() {
    const listEl = document.getElementById("blog-list");
    const moreBtn = document.getElementById("blog-more");
    if (!listEl || !moreBtn) return;

    const filtered = filterPosts();
    if (filtered.length === 0) {
        listEl.replaceChildren();
        moreBtn.hidden = true;
        showBlogStatus("empty", "Публикации не найдены.");
        return;
    }

    showBlogStatus("success");
    const visible = filtered.slice(0, limit);
    listEl.replaceChildren(
        ...visible.map((post) => {
            const author = users.find((user) => user.id === post.userId);
            return createBlogCard(post, author);
        })
    );
    moreBtn.hidden = limit >= filtered.length;
}

function bindBlogEvents() {
    if (initialized) return;
    initialized = true;

    const searchInput = document.getElementById("blog-search");
    const authorSelect = document.getElementById("blog-author");
    const moreBtn = document.getElementById("blog-more");
    const retryBtn = document.getElementById("blog-retry");

    if (searchInput) {
        const delayedRender = debounce(renderBlog, 300);
        searchInput.addEventListener("input", () => {
            query = searchInput.value;
            limit = PAGE_SIZE;
            delayedRender();
        });
    }

    if (authorSelect) {
        authorSelect.addEventListener("change", () => {
            authorId = authorSelect.value;
            limit = PAGE_SIZE;
            renderBlog();
        });
    }

    if (moreBtn) {
        moreBtn.addEventListener("click", () => {
            limit += PAGE_SIZE;
            renderBlog();
        });
    }

    if (retryBtn) {
        retryBtn.addEventListener("click", loadBlog);
    }
}

export async function loadBlog() {
    bindBlogEvents();
    if (loadingBlog) return;

    const retryBtn = document.getElementById("blog-retry");
    loadingBlog = true;
    if (retryBtn) retryBtn.disabled = true;

    try {
        showBlogStatus("loading", "Загружаем публикации блога...");
        const [postsData, usersData] = await Promise.all([
            requestJSON(`${API_BASE}/posts`),
            requestJSON(`${API_BASE}/users`)
        ]);
        posts = Array.isArray(postsData) ? postsData : [];
        users = Array.isArray(usersData) ? usersData : [];
        fillAuthorSelect();
        renderBlog();
    } catch (err) {
        showBlogStatus("error", `Не удалось загрузить блог: ${err.message}`);
    } finally {
        loadingBlog = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}
