// Вспомогательные функции для Web Storage и Debounce (ЛР №14–15)

export function readJsonStorage(storage, key, fallback) {
    try {
        const raw = storage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function writeJsonStorage(storage, key, value) {
    storage.setItem(key, JSON.stringify(value));
}

export function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}
