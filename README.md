# Growing Landing (Лабораторная работа №15)

Учебный проект портфолио на HTML, CSS и Vanilla JavaScript с использованием `Fetch API`, `ES Modules` и внешнего REST API (`JSONPlaceholder`).

## Что реализовано

- **Локальные JSON-файлы** (`data/projects.json`, `data/services.json`, `data/reviews.json`) с сохранением всех полей и ID.
- **Универсальный API-модуль** (`js/api.js`): `requestJSON(url, options)` с проверкой `response.ok` и `loadJSON(file)`.
- **Параллельная загрузка** через `Promise.all` (`js/content.js`), состояния `Loading`, `Error`, `Empty`, `Success` и кнопка **Retry** с защитой от двойного клика.
- **Раздел Blog** (`js/blog.js`): параллельная загрузка `posts` и `users` из JSONPlaceholder, поиск по заголовку (с Debounce), фильтр по автору, `Show More` (+6), ленивая загрузка комментариев к публикации.
- **Архитектура ES Modules** (`js/main.js` — единая точка входа через `type="module"`): `api.js`, `storage.js`, `theme.js`, `faq.js`, `services.js`, `reviews.js`, `projects.js`, `form.js`, `content.js`, `blog.js`, `http-demo.js`.
- **Сохранение всего функционала ЛР №1–14**: тема, фильтры, избранное, черновик, `sessionStorage`, автослайдер отзывов, маска телефона `+996`, RegExp-валидация и имитация отправки формы.

## Локальный запуск

Запускайте через локальный HTTP-сервер (встроенный предпросмотр WebStorm / Live Server), **не** через `file://`:

```bash
python3 -m http.server 8080
```

После запуска откройте `http://127.0.0.1:8080/index.html`.
