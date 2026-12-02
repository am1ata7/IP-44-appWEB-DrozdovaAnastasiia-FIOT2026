// Завдання 1. Запросити число через prompt, вивести його шаблонним
// рядком у консоль, а через alert повідомити його знак.
function task1() {
    const value = prompt("Введіть число:");
    console.log(`Завдання 1. Введене значення: ${value}`);
    if (value === null) {
        return;
    }

    const number = Number(value.replace(",", "."));
    if (value.trim() === "" || !Number.isFinite(number)) {
        alert("Введіть коректне число.");
    } else if (number < 0) {
        alert("Число від'ємне");
    } else if (number > 0) {
        alert("Число додатнє");
    } else {
        alert("Число дорівнює нулю");
    }
}

// Завдання 2. Запросити число від 1 до 4 і визначити пору року
// через switch-case. Передбачити default і вивести результат у консоль.
function task2() {
    const number = prompt("Введіть номер пори року від 1 до 4:");
    let result;

    switch (number) {
        case "1":
            result = "зима";
            break;
        case "2":
            result = "весна";
            break;
        case "3":
            result = "літо";
            break;
        case "4":
            result = "осінь";
            break;
        default:
            result = "Невідомий номер пори року";
    }

    console.log("Завдання 2:", result);
}

// Завдання 3. Запросити логін Admin або User і вивести його в консоль
// шаблонним рядком. Для відомого логіна запросити відповідний пароль.
// Повідомити про успішний вхід, скасування або невідомого користувача.
function task3() {
    const adminPassword = "Admin123";
    const userPassword = "User123";
    const login = prompt("Введіть логін (Admin або User):");
    console.log(`Завдання 3. Логін: ${login}`);

    if (login === null || login.trim() === "") {
        alert("Cancelled");
        return;
    }
    if (login !== "Admin" && login !== "User") {
        alert("I don't know you");
        return;
    }

    const password = prompt("Введіть пароль (Admin123 для Admin, User123 для User):");
    if (password === null || password === "") {
        alert("Cancelled");
    } else if ((login === "Admin" && password === adminPassword) ||
               (login === "User" && password === userPassword)) {
        alert(`Hello, ${login}`);
    } else {
        alert("Wrong password");
    }
}

// Завдання 4. Повернути повідомлення про купівлю quantity дроїдів,
// обчисливши загальну вартість за ціною одного дроїда.
function makeTransaction(quantity, pricePerDroid) {
    const totalPrice = quantity * pricePerDroid;
    return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

// Завдання 5. Повернути true, якщо рядок містить spam або sale
// у будь-якому регістрі, і false в іншому випадку.
function checkForSpam(message) {
    const lowerCaseMessage = message.toLowerCase();
    return lowerCaseMessage.includes("spam") || lowerCaseMessage.includes("sale");
}

// Завдання 6. За допомогою циклу та if побудувати новий масив
// з елементів numbers, більших за value.
function filterArray(numbers, value) {
    const result = [];

    for (const number of numbers) {
        if (number > value) {
            result.push(number);
        }
    }

    return result;
}

// Завдання 7, варіант 3. Задати довжину A через prompt, побудувати
// B за формулою B[i] = max(A) * A[i], вивести A та B, а потім
// відсортувати B за спаданням методом вставки.
function buildArray(numbers) {
    let max = numbers[0];
    for (const number of numbers) {
        if (number > max) {
            max = number;
        }
    }

    const result = [];
    for (const number of numbers) {
        result.push(max * number);
    }
    return result;
}

function insertionSortDescending(numbers) {
    const result = numbers.slice();

    for (let i = 1; i < result.length; i++) {
        const current = result[i];
        let j = i - 1;
        while (j >= 0 && result[j] < current) {
            result[j + 1] = result[j];
            j--;
        }
        result[j + 1] = current;
    }

    return result;
}

function task7() {
    const input = prompt("Введіть кількість елементів масиву A (1–100):", "5");
    if (input === null) {
        return;
    }
    const length = Number(input);
    if (!Number.isInteger(length) || length < 1 || length > 100) {
        alert("Введіть ціле число від 1 до 100.");
        return;
    }

    const arrayA = [];
    for (let i = 0; i < length; i++) {
        arrayA.push(Math.floor(Math.random() * 41) - 20);
    }
    const arrayB = buildArray(arrayA);
    console.log("Завдання 7. Масив A:", arrayA);
    console.log("Масив B:", arrayB);
    console.log("Масив B після сортування вставками:", insertionSortDescending(arrayB));
}

// Завдання 8. Згенерувати двовимірний масив додатних і від'ємних
// чисел, розділити їх на два масиви і замінити третє додатне число
// від'ємним числом із prompt. Вивести масиви в консоль.
function task8() {
    const matrix = [];
    const positive = [];
    const negative = [];

    for (let i = 0; i < 3; i++) {
        const row = [];
        for (let j = 0; j < 4; j++) {
            const number = Math.floor(Math.random() * 20) + 1;
            if (j % 2 === 0) {
                row.push(number);
                positive.push(number);
            } else {
                row.push(-number);
                negative.push(-number);
            }
        }
        matrix.push(row);
    }

    console.log("Завдання 8. Початковий масив:", matrix);
    console.log("Додатні числа:", positive.slice());
    console.log("Від'ємні числа:", negative);
    const input = prompt("Введіть від'ємне число для заміни третього елемента:", "-10");
    if (input === null) {
        return;
    }
    const replacement = Number(input.replace(",", "."));
    if (!Number.isFinite(replacement) || replacement >= 0) {
        alert("Введіть від'ємне число.");
        return;
    }

    positive[2] = replacement;
    console.log("Масив після заміни:", positive);
}

// Завдання 9, варіант 3. Створити калькулятор з кнопками цифр
// та операцій +, -, *, /, %, квадратного кореня та x^y.
function calculate(first, second, operation) {
    switch (operation) {
        case "+":
            return first + second;
        case "-":
            return first - second;
        case "*":
            return first * second;
        case "/":
            return first / second;
        case "%":
            return first % second;
        case "sqrt":
            return Math.sqrt(first);
        case "power":
            return first ** second;
    }
}

const firstNumber = document.querySelector("#first-number");
const secondNumber = document.querySelector("#second-number");
const calculatorResult = document.querySelector("#result");
let activeNumber = firstNumber;

firstNumber.addEventListener("focus", function () {
    activeNumber = firstNumber;
});
secondNumber.addEventListener("focus", function () {
    activeNumber = secondNumber;
});

function showCalculation(operation) {
    const first = Number(firstNumber.value.replace(",", "."));
    const second = Number(secondNumber.value.replace(",", "."));

    if (!firstNumber.value.trim() || !Number.isFinite(first) ||
        (operation !== "sqrt" && (!secondNumber.value.trim() || !Number.isFinite(second)))) {
        calculatorResult.textContent = "Введіть коректні числа.";
        return;
    }
    if ((operation === "/" || operation === "%") && second === 0) {
        calculatorResult.textContent = "Ділення на нуль неможливе.";
        return;
    }
    if (operation === "sqrt" && first < 0) {
        calculatorResult.textContent = "Підкореневе число має бути невід'ємним.";
        return;
    }

    const result = calculate(first, second, operation);
    if (Number.isFinite(result)) {
        calculatorResult.textContent = result;
        console.log("Завдання 9:", operation, first, operation === "sqrt" ? "" : second, "=", result);
    } else {
        calculatorResult.textContent = "Результат поза діапазоном дійсних чисел.";
    }
}

document.querySelector("#calculator").addEventListener("click", function (event) {
    const key = event.target.dataset.key;
    const operation = event.target.dataset.operation;

    if (operation) {
        showCalculation(operation);
    } else if (key === "clear") {
        firstNumber.value = "";
        secondNumber.value = "";
        calculatorResult.textContent = "—";
        firstNumber.focus();
    } else if (key === "sign") {
        if (activeNumber.value.startsWith("-")) {
            activeNumber.value = activeNumber.value.slice(1);
        } else {
            activeNumber.value = "-" + activeNumber.value;
        }
    } else if (key) {
        if (key !== "." || !/[.,]/.test(activeNumber.value)) {
            activeNumber.value += key;
        }
    }
});

document.querySelector("#tasks").addEventListener("click", function (event) {
    switch (event.target.dataset.task) {
        case "1":
            task1();
            break;
        case "2":
            task2();
            break;
        case "3":
            task3();
            break;
        case "4":
            console.log("Завдання 4:", makeTransaction(5, 300));
            break;
        case "5":
            console.log("Завдання 5:", checkForSpam("Get this on sAlE"), checkForSpam("Nice fragrance"));
            break;
        case "6":
            console.log("Завдання 6:", filterArray([1, 5, 8, 12, 17], 8));
            break;
        case "7":
            task7();
            break;
        case "8":
            task8();
            break;
    }
});
