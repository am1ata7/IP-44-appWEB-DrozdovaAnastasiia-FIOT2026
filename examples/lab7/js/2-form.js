"use strict";

const feedbackForm = document.querySelector(".feedback-form");
const feedbackStorageKey = "feedback-form-state";
const feedbackStatus = document.querySelector("#feedback-status");
const formData = { email: "", message: "" };

function saveFormState() {
    try {
        localStorage.setItem(feedbackStorageKey, JSON.stringify(formData));
    } catch (error) {
        feedbackStatus.textContent = "Не вдалося зберегти чернетку в браузері.";
        console.error("localStorage is unavailable:", error);
    }
}

// Делегування: один input-обробник синхронізує обидва поля та зберігає стан.
feedbackForm.addEventListener("input", event => {
    const { name } = event.target;
    if (name !== "email" && name !== "message") return;
    formData[name] = event.target.value.trim();
    saveFormState();
});

try {
    const savedState = localStorage.getItem(feedbackStorageKey);
    if (savedState) {
        const parsedState = JSON.parse(savedState);
        formData.email = typeof parsedState.email === "string" ? parsedState.email : "";
        formData.message = typeof parsedState.message === "string" ? parsedState.message : "";
        feedbackForm.elements.email.value = formData.email;
        feedbackForm.elements.message.value = formData.message;
    }
} catch (error) {
    feedbackStatus.textContent = "Не вдалося відновити чернетку.";
    console.error("Could not restore feedback form:", error);
}

feedbackForm.addEventListener("submit", event => {
    event.preventDefault();
    formData.email = feedbackForm.elements.email.value.trim();
    formData.message = feedbackForm.elements.message.value.trim();
    if (!formData.email || !formData.message) {
        alert("Fill please all fields");
        return;
    }

    console.log({ email: formData.email, message: formData.message });
    try {
        localStorage.removeItem(feedbackStorageKey);
    } catch (error) {
        console.error("Could not clear feedback form state:", error);
    }
    formData.email = "";
    formData.message = "";
    feedbackForm.reset();
    feedbackStatus.textContent = "Дякуємо! Повідомлення підготовлено.";
});
