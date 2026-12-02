"use strict";

function runExercises() {
    // 1.1.3. Створити об'єкт товару та окремо вивести назву, категорію, ціну й залишок.
    const product = { name: "Libre", category: "Amber", price: 90, quantity: 5 };
    console.log("1.1.3", product.name);
    console.log("Категорія", product.category);
    console.log("Ціна", product.price);
    console.log("Залишок", product.quantity);

    // 1.1.7. Вивести ноутбук до й після видалення processor та ram.
    const laptop = { brand: "Lenovo", model: "IdeaPad", processor: "Ryzen 5", ram: 16, price: 600 };
    console.log("1.1.7 До видалення", { ...laptop });
    delete laptop.processor;
    delete laptop.ram;
    console.log("Після видалення", laptop);

    // 1.2.3. Перетворити властивості автомобіля на пари ключ — значення.
    const car = { brand: "Toyota", model: "Corolla", year: 2024, color: "white" };
    console.log("1.2.3", Object.entries(car));

    // 1.2.10. Заморозити налаштування і перевірити стан об'єкта.
    const settings = { theme: "light", language: "uk", fontSize: 16 };
    console.log("1.2.10 До заморожування", Object.isFrozen(settings));
    Object.freeze(settings);
    console.log("Після заморожування", Object.isFrozen(settings));

    // 1.3.3. Вивести назви першої й останньої книг із масиву п'яти книг.
    const books = [
        { title: "Perfume", author: "Patrick Süskind" },
        { title: "The Secret of Scent", author: "Luca Turin" },
        { title: "Essence and Alchemy", author: "Mandy Aftel" },
        { title: "The Perfume Companion", author: "Sarah McCartney and Samantha Scriven" },
        { title: "The Scent of Desire", author: "Rachel Herz" }
    ];
    console.log("1.3.3", books[0].title, books[books.length - 1].title);

    // 1.3.8. Циклом for...of підрахувати вартість запасу товарів з урахуванням кількості.
    function stockValue(products) {
        let total = 0;
        for (const product of products) {
            total += product.price * product.quantity;
        }
        return total;
    }

    const products = [
        { id: 1, name: "Libre", category: "Amber", price: 90, quantity: 5 },
        { id: 2, name: "J’adore", category: "Floral", price: 80, quantity: 3 },
        { id: 3, name: "Baccarat Rouge 540", category: "Amber", price: 200, quantity: 2 }
    ];
    console.log("1.3.8", stockValue(products), stockValue([]));

    // 1.4.3. Деструктуризувати товар і задати знижку 0 за замовчуванням.
    const { name, price, discount = 0 } = product;
    console.log("1.4.3", name, price, discount);

    // 1.4.7. Деструктуризувати ім'я, вік і групу в параметрах showStudent.
    function showStudent({ name, age, group }) {
        console.log(name, age, group);
    }
    console.log("1.4.7");
    showStudent({ name: "Анастасія", age: 20, group: "ІП-44" });
    showStudent({ name: "Олена", age: 19, group: "ІП-43" });

    // 1.4.10. Вкладеною деструктуризацією отримати ім'я, пошту, місто і статус.
    const response = {
        status: 200,
        data: {
            user: {
                name: "ScentLover",
                email: "scentlover@example.com",
                address: { city: "Київ" }
            }
        }
    };
    const {
        status: responseStatus,
        data: { user: { name: userName, email: userEmail, address: { city: userCity } } }
    } = response;
    console.log("1.4.10", userName, userEmail, userCity, responseStatus);

    // 1.5.3. Передати в formatName функції верхнього регістру та великої першої літери.
    function formatName(name, callback) {
        return callback(name);
    }

    function uppercase(name) {
        return name.toUpperCase();
    }

    function capitalize(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }

    console.log("1.5.3", formatName("libre", uppercase), formatName("libre", capitalize));
    console.log("1.5.3", formatName("chanel", uppercase), formatName("chanel", capitalize));

    // 1.5.9. Передати кожне число з масиву в callback, який виводить квадрат.
    function processArray(numbers, callback) {
        for (const number of numbers) {
            callback(number);
        }
    }

    function printSquare(number) {
        console.log(number ** 2);
    }

    console.log("1.5.9");
    processArray([2, -3, 4], printSquare);
    processArray([0, 5], printSquare);

    // 1.6.3. Стрілочною функцією перевірити парність п'яти різних чисел.
    const isEven = number => number % 2 === 0;
    console.log("1.6.3", isEven(-2), isEven(0), isEven(1), isEven(8), isEven(15));

    // 1.6.6. Стрілочною функцією без параметрів повернути поточну дату.
    const showDate = () => new Date();
    console.log("1.6.6", showDate());

    // 1.7.3. Передати стрілочні функції верхнього, нижнього регістру та trim у formatText.
    function formatText(text, callback) {
        return callback(text);
    }

    const text = "  Sillage  ";
    console.log("1.7.3", formatText(text, value => value.toUpperCase()));
    console.log("1.7.3", formatText(text, value => value.toLowerCase()));
    console.log("1.7.3", formatText(text, value => value.trim()));

    // 1.8.3. Відібрати через filter студентів з оцінкою від 80 балів.
    const students = [
        { name: "Анастасія", age: 20, grade: 92 },
        { name: "Олена", age: 19, grade: 80 },
        { name: "Іван", age: 20, grade: 79 }
    ];
    console.log("1.8.3", students.filter(student => student.grade >= 80));

    // 1.8.5. Знайти індекс товару за id через findIndex і повідомити, якщо його немає.
    function findProductIndex(id) {
        const index = products.findIndex(product => product.id === id);
        console.log("1.8.5", id, index === -1 ? "Товар не знайдено" : index);
    }

    findProductIndex(2);
    findProductIndex(99);

    // 1.8.10. Відібрати товари за категорією, застосувати 10% знижки та підрахувати суму запасу.
    function showCategoryTotal(category) {
        const selected = products.filter(product => product.category === category);
        const discounted = selected.map(product => ({
            name: product.name,
            price: Math.round(product.price * 90) / 100
        }));
        const total = discounted.reduce((sum, product, index) => {
            return sum + Math.round(product.price * 100) * selected[index].quantity;
        }, 0) / 100;
        console.log("1.8.10", category, discounted, total);
    }

    showCategoryTotal("Amber");
    showCategoryTotal("Floral");
    showCategoryTotal("Fresh");
}

document.querySelector("#run-exercises").addEventListener("click", runExercises);

// 1.7.5. Стрілочним обробником кліку вивести повідомлення на сторінці й у Console.
const message = document.querySelector("#button-message");
document.querySelector("#show-message").addEventListener("click", () => {
    message.textContent = "Кнопка спрацювала.";
    console.log("1.7.5", message.textContent);
});

// 1.7.8. Стрілочним callback щосекунди виводити лічильник і зупинити його після п'ятого повторення.
const timerButton = document.querySelector("#start-counter");
const counterOutput = document.querySelector("#counter");
timerButton.addEventListener("click", () => {
    let count = 0;
    timerButton.disabled = true;
    counterOutput.textContent = "0";

    const timer = setInterval(() => {
        count++;
        counterOutput.textContent = String(count);
        console.log("1.7.8", count);
        if (count === 5) {
            clearInterval(timer);
            timerButton.disabled = false;
        }
    }, 1000);
});
