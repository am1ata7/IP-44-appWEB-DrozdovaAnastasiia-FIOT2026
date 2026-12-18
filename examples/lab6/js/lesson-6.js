"use strict";

class Perfume {
    constructor(name, family) {
        this.name = name;
        this.family = family;
    }
    describe() {
        return `${this.name} — ${this.family}`;
    }
}
const samplePerfume = new Perfume("Libre", "Amber Fougère");
document.querySelector("#prototype-output").textContent = `${samplePerfume.describe()} · prototype method: ${Object.getPrototypeOf(samplePerfume) === Perfume.prototype}`;
const secretInput = document.querySelector("#secret-text");
const toggleSecretButton = document.querySelector("#toggle-secret");
let secretValue = "";
toggleSecretButton.addEventListener("click", () => {
    const hidden = toggleSecretButton.getAttribute("aria-pressed") === "true";
    if (hidden) {
        secretInput.value = secretValue;
        secretInput.readOnly = false;
    } else {
        secretValue = secretInput.value;
        secretInput.value = "*".repeat(secretValue.length);
        secretInput.readOnly = true;
    }
    toggleSecretButton.textContent = hidden ? "Приховати" : "Розкрити";
    toggleSecretButton.setAttribute("aria-pressed", String(!hidden));
});

// Завдання 5: event.target указує, де відбувся клік; closest перевіряє div#place.
const place = document.querySelector("#place");
window.addEventListener("click", event => {
    const clickedInsidePlace = event.target === place || place.contains(event.target);
    console.log(clickedInsidePlace);
});

// Завдання 7: кількість категорій, заголовків та всіх вкладених пунктів.
const categoryItems = document.querySelectorAll("#categories > .item");
console.log(`У списку категорій: ${categoryItems.length}`);
categoryItems.forEach(item => {
    const heading = item.firstElementChild;
    const nestedItems = item.querySelectorAll("ul li");
    console.log(`Категорія: ${heading.textContent}; елементів: ${nestedItems.length}`);
});
document.querySelector("#category-summary").textContent = `${categoryItems.length} категорії. Деталі — у консолі.`;

// Завдання 8: не перезавантажувати сторінку, перевірити поля та очистити форму.
document.querySelector("#login-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value.trim();
    if (!email || !password) {
        alert("All form fields must be filled in");
        return;
    }
    const loginData = { email, password };
    console.log(loginData);
    document.querySelector("#login-status").textContent = `Дані для ${email} виведено в консоль.`;
    form.reset();
});

// Завдання 9: згенерувати HEX-колір і застосувати його до body.
function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`;
}
document.querySelector("#change-color").addEventListener("click", () => {
    const color = getRandomHexColor();
    document.body.style.backgroundColor = color;
    document.querySelector("#color-value").textContent = color;
});

// Завдання 10: Create формує колекцію, Destroy видаляє її.
const boxCountInput = document.querySelector("#box-count");
const boxes = document.querySelector("#boxes");
const controls = document.querySelector("#controls");
function createBoxes(amount) {
    const elements = [];
    for (let index = 0; index < amount; index++) {
        const box = document.createElement("div");
        const size = 30 + index * 10;
        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        box.style.backgroundColor = getRandomHexColor();
        elements.push(box);
    }
    boxes.replaceChildren(...elements);
}
controls.addEventListener("click", event => {
    if (event.target.matches("[data-create]")) {
        const amount = Number(boxCountInput.value);
        if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
            boxCountInput.setCustomValidity("Введіть ціле число від 1 до 100.");
            boxCountInput.reportValidity();
            return;
        }
        boxCountInput.setCustomValidity("");
        createBoxes(amount);
        boxCountInput.value = "";
    }
    if (event.target.matches("[data-destroy]")) boxes.replaceChildren();
});


