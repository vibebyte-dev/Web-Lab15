// Учебный модуль проверки HTTP-методов GET, POST, PUT, PATCH, DELETE (Задание 08)
// Не запускается автоматически при загрузке сайта.
import { requestJSON } from "./api.js";

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";
const HEADERS = { "Content-Type": "application/json" };

export async function runHttpMethodsDemo() {
    const samplePost = { title: "Demo", body: "Text", userId: 1 };

    console.log("GET:", await requestJSON(BASE_URL + "/1"));

    for (const method of ["POST", "PUT", "PATCH"]) {
        const url = method === "POST" ? BASE_URL : BASE_URL + "/1";
        const body = method === "PATCH" ? { title: "New" } : samplePost;
        const result = await requestJSON(url, {
            method,
            headers: HEADERS,
            body: JSON.stringify(body)
        });
        console.log(method + ":", result);
    }

    console.log("DELETE:", await requestJSON(BASE_URL + "/1", { method: "DELETE" }));
}
