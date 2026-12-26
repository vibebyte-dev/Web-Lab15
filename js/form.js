// Модуль формы обратной связи (RegExp, маска +996, черновик, async-имитация)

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

function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята! Мы скоро свяжемся с вами.");
            else reject(new Error("Ошибка отправки. Данные сохранены — попробуйте ещё раз."));
        }, 2000);
    });
}

export function initForm() {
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

    const sendBtn = document.getElementById("send-btn");
    const statusBox = document.getElementById("form-status");
    const statusSpinner = statusBox ? statusBox.querySelector(".spinner") : null;
    const statusText = document.getElementById("status-text");

    if (
        !(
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
        )
    ) {
        return;
    }

    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRe = /^\+996\d{9}$/;

    function showResult(input, errorEl, message) {
        errorEl.textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    function setState(type, message = "") {
        if (!statusBox || !statusText || !sendBtn) return;
        statusBox.classList.remove("loading", "success", "error");
        statusBox.classList.add(type);
        statusBox.hidden = false;
        if (statusSpinner) statusSpinner.hidden = type !== "loading";
        statusText.textContent = message;
        sendBtn.disabled = type === "loading";
    }

    function validateName() {
        const value = nameInput.value.trim();
        let message = "";
        if (value.length === 0) message = "Введите ваше имя";
        else if (value.length < 2) message = "Имя должно содержать минимум 2 символа";
        else if (value.length > 50) message = "Имя не должно превышать 50 символов";
        else if (!nameRe.test(value)) message = "Допустимы только буквы, пробел и дефис";
        return showResult(nameInput, nameError, message);
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        let message = "";
        if (value === "") message = "Введите email";
        else if (!emailRe.test(value)) message = "Введите корректный email";
        return showResult(emailInput, emailError, message);
    }

    function validatePhone() {
        const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
        let message = "";
        if (cleaned === "") message = "Введите номер телефона";
        else if (!phoneRe.test(cleaned)) message = "Введите номер в формате +996 (700) 123-456";
        return showResult(phoneInput, phoneError, message);
    }

    function validateService() {
        return showResult(serviceSelect, serviceError, serviceSelect.value !== "" ? "" : "Выберите услугу");
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        let message = "";
        if (value.length === 0) message = "Введите сообщение";
        else if (value.length < 10) message = "Сообщение должно содержать минимум 10 символов";
        else if (value.length > 500) message = "Сообщение не должно превышать 500 символов";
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

    function clearFormValidationState() {
        const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreeCheckbox];
        const errors = [nameError, emailError, phoneError, serviceError, messageError, agreeError];
        fields.forEach((field) => {
            field.classList.remove("valid", "invalid");
            field.removeAttribute("aria-invalid");
        });
        errors.forEach((el) => {
            el.textContent = "";
        });
    }

    phoneInput.addEventListener("input", () => {
        phoneInput.value = formatPhoneMask(phoneInput.value);
        if (phoneInput.classList.contains("invalid") || phoneInput.classList.contains("valid")) {
            validatePhone();
        }
    });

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
            while (digitIdx > 6 && /\D/.test(val[digitIdx - 1])) digitIdx--;
            if (digitIdx > 6) {
                phoneInput.value = formatPhoneMask(val.slice(0, digitIdx - 1) + val.slice(start));
                if (phoneInput.classList.contains("invalid") || phoneInput.classList.contains("valid")) {
                    validatePhone();
                }
            }
        }
    });

    const savedDraft = localStorage.getItem("draft");
    if (savedDraft !== null) {
        messageInput.value = savedDraft;
    }

    messageInput.addEventListener("input", () => {
        localStorage.setItem("draft", messageInput.value);
        updateMessageCounter();
        if (messageInput.classList.contains("invalid") || messageInput.classList.contains("valid")) {
            validateMessage();
        }
    });

    nameInput.addEventListener("blur", validateName);
    nameInput.addEventListener("input", () => {
        if (nameInput.classList.contains("invalid") || nameInput.classList.contains("valid")) validateName();
    });
    emailInput.addEventListener("blur", validateEmail);
    emailInput.addEventListener("input", () => {
        if (emailInput.classList.contains("invalid") || emailInput.classList.contains("valid")) validateEmail();
    });
    phoneInput.addEventListener("blur", validatePhone);
    serviceSelect.addEventListener("change", validateService);
    messageInput.addEventListener("blur", validateMessage);
    agreeCheckbox.addEventListener("change", validateAgreement);

    const clearBanner = () => {
        if (formFeedback.classList.contains("is-error")) {
            formFeedback.textContent = "";
            formFeedback.className = "form-feedback";
        }
    };
    contactForm.addEventListener("input", clearBanner);
    contactForm.addEventListener("change", clearBanner);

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
        console.log("ЛР №15 — данные формы (FormData):", data);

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

    // Делегирование кликов по кнопкам «Заказать» (работает после динамической загрузки услуг из JSON)
    const servicesList = document.getElementById("services-list");
    if (servicesList) {
        servicesList.addEventListener("click", (event) => {
            const button = event.target.closest(".order-btn");
            if (!button) return;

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
            clearBanner();

            contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
            nameInput.focus({ preventScroll: true });
        });
    }

    updateMessageCounter();
}
