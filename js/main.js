// Единая точка входа приложения (ES Modules, ЛР №15)
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProjects } from "./projects.js";
import { initReviews } from "./reviews.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

async function init() {
    initTheme();
    initFAQ();
    initForm();
    initProjects();
    initReviews();
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
