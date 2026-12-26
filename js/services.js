// Модуль динамического рендера услуг (ЛР №15)

let services = [];

function createServiceCard(service) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const num = document.createElement("span");
    num.classList.add("card-number");
    num.textContent = service.number;

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.classList.add("button", "button-outline", "order-btn");
    btn.dataset.service = service.id;
    btn.textContent = "Заказать";

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.append(icon, num, title, desc, btn, arrow);
    return card;
}

export function renderServices() {
    const container = document.getElementById("services-list");
    if (!container) return;
    container.replaceChildren(...services.map(createServiceCard));
}

export function setServices(items) {
    services = Array.isArray(items) ? items : [];
    renderServices();
}
