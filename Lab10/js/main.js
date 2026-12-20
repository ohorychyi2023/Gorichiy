/*
 * Лабораторна робота №10 — Робота з циклами в JavaScript
 * Варіант 1 (номер у списку 7, 7 % 2 = 1)
 * Виконав: Горичий Олександр, ТК-41
 */

// Зчитує ціле число через prompt(), повторюючи запит, доки введення некоректне.
// Повертає null, якщо користувач натиснув «Скасувати».
function readInt(message, min, max) {
    let value;
    do {
        const answer = prompt(message);
        if (answer === null) return null;
        value = Number(answer.trim());
        if (!Number.isInteger(value) || value < min || value > max) {
            alert(`Введіть ціле число від ${min} до ${max}.`);
            value = NaN;
        }
    } while (Number.isNaN(value));
    return value;
}

// ===================== Завдання 1: ромб із цифр =====================
// Для n = 3:     1
//               121
//              12321
//               121
//                1
function buildDiamond(n) {
    const rows = [];
    // верхня половина разом із середнім рядком: i = 1..n
    for (let i = 1; i <= n; i++) {
        let row = ' '.repeat(n - i);
        for (let j = 1; j <= i; j++) row += j;        // зростання 1..i
        for (let j = i - 1; j >= 1; j--) row += j;    // спадання i-1..1
        rows.push(row);
    }
    // нижня половина — дзеркальна до верхньої без середнього рядка
    for (let i = n - 1; i >= 1; i--) {
        rows.push(rows[i - 1]);
    }
    return rows;
}

function task1() {
    const n = readInt('Завдання 1. Введіть розмір ромба n (1–9):', 1, 9);
    if (n === null) return;
    console.log(`Ромб для n = ${n}:`);
    buildDiamond(n).forEach((row) => console.log(row));
}

// ===================== Завдання 2: гармонічний ряд =====================
// S = 1 + 1/2 + 1/3 + ... + 1/n
function task2() {
    const n = readInt('Завдання 2. Введіть кількість членів ряду n (1–1000):', 1, 1000);
    if (n === null) return;
    let sum = 0;
    const terms = [];
    let i = 1;
    while (i <= n) {
        sum += 1 / i;
        terms.push(i === 1 ? '1' : `1/${i}`);
        i++;
    }
    const shown = n <= 10 ? terms.join(' + ') : `${terms.slice(0, 5).join(' + ')} + ... + ${terms[n - 1]}`;
    console.log(`Ряд: S = ${shown}`);
    console.log(`Сума ряду для n = ${n}: S = ${sum.toFixed(6)}`);
}

// ===================== Завдання 3: гра «Вгадай число» =====================
function task3() {
    const secret = Math.floor(Math.random() * 20) + 1; // випадкове ціле 1..20
    let attempts = 0;
    let guess;
    console.log('Гра «Вгадай число» почалася: загадано число від 1 до 20.');
    do {
        guess = readInt('Завдання 3. Вгадайте число від 1 до 20:', 1, 20);
        if (guess === null) {
            console.log(`Гру перервано. Загадане число було ${secret}.`);
            return;
        }
        attempts++;
        if (guess < secret) {
            alert('Загадане число більше');
            console.log(`Спроба ${attempts}: ${guess} — більше`);
        } else if (guess > secret) {
            alert('Загадане число менше');
            console.log(`Спроба ${attempts}: ${guess} — менше`);
        }
    } while (guess !== secret);
    alert(`Вітаю! Ви вгадали число ${secret} за ${attempts} спроб(и).`);
    console.log(`Спроба ${attempts}: ${guess} — вгадано! Кількість спроб: ${attempts}`);
}

// ===================== Кнопки запуску =====================
document.getElementById('run-1').addEventListener('click', task1);
document.getElementById('run-2').addEventListener('click', task2);
document.getElementById('run-3').addEventListener('click', task3);
