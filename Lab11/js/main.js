/*
 * Лабораторна робота №11 — Функції та функціональні вирази у JavaScript
 * Варіант 1 (непарний номер у списку — 7)
 * Виконав: Горичий Олександр, ТК-41
 */

// ===================== Завдання 1: Function Declaration =====================
// Сума чисел від 1 до n. Оголошення функції піднімається (hoisting),
// тому її можна викликати ще до місця оголошення.
console.log('--- Завдання 1: calculateSum(n) ---');
console.log('calculateSum(10) =', calculateSum(10)); // 55 — виклик до оголошення

function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log('calculateSum(100) =', calculateSum(100)); // 5050

// ===================== Завдання 2: Function Expression =====================
console.log('--- Завдання 2: multiply(a, b) ---');
const multiply = function (a, b) {
    return a * b;
};
console.log('multiply(6, 7) =', multiply(6, 7));       // 42
console.log('multiply(2.5, 4) =', multiply(2.5, 4));   // 10

// ===================== Завдання 3: Arrow Function =====================
console.log('--- Завдання 3: power(a, b) ---');
const power = (a, b = 2) => a ** b;   // b = 2 — параметр за замовчуванням
console.log('power(2, 10) =', power(2, 10)); // 1024
console.log('power(5) =', power(5));         // 25
console.log('power(9, 0.5) =', power(9, 0.5)); // 3

// ===================== Завдання 4: рекурсія =====================
// H(n) = 1 + 1/2 + 1/3 + ... + 1/n
console.log('--- Завдання 4: harmonicSeries(n) ---');
function harmonicSeries(n) {
    if (n <= 0) return 0;               // захист від некоректного n
    if (n === 1) return 1;              // базовий випадок
    return 1 / n + harmonicSeries(n - 1); // рекурсивний виклик
}
console.log('harmonicSeries(1) =', harmonicSeries(1));            // 1
console.log('harmonicSeries(4) =', harmonicSeries(4).toFixed(4)); // 2.0833
console.log('harmonicSeries(10) =', harmonicSeries(10).toFixed(4)); // 2.9290

// ===================== Завдання 5: замикання =====================
console.log('--- Завдання 5: createMultiplier(multiplier) ---');
function createMultiplier(multiplier) {
    // внутрішня функція «запам'ятовує» multiplier після завершення createMultiplier
    return function (number) {
        return number * multiplier;
    };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
const toCents = createMultiplier(100);
console.log('double(8) =', double(8));       // 16
console.log('triple(8) =', triple(8));       // 24
console.log('toCents(4.5) =', toCents(4.5)); // 450

// ===================== Завдання 6*: колбек для Set =====================
console.log('--- Завдання 6*: processSet(set, callback) ---');
function processSet(set, callback) {
    const result = new Set();
    for (const item of set) {
        result.add(callback(item));
    }
    return result;
}
const numbers = new Set([1, 2, 3, 4, 5]);
console.log('Вихідна множина:', [...numbers]);
console.log('Квадрати:', [...processSet(numbers, (x) => x * x)]);        // [1,4,9,16,25]
console.log('Помножені на 3:', [...processSet(numbers, triple)]);       // [3,6,9,12,15]
const words = new Set(['html', 'css', 'js']);
console.log('Великими літерами:', [...processSet(words, (w) => w.toUpperCase())]); // ["HTML","CSS","JS"]

// ===================== Додатково: rest і spread =====================
console.log('--- Додатково: ...rest і ...spread ---');
function sumAll(...values) {          // rest — збирає всі аргументи в масив
    return values.reduce((acc, v) => acc + v, 0);
}
const list = [4, 8, 15, 16, 23, 42];
console.log('sumAll(1, 2, 3) =', sumAll(1, 2, 3));   // 6
console.log('sumAll(...list) =', sumAll(...list));  // 108 — spread розгортає масив в аргументи
console.log('Math.max(...list) =', Math.max(...list)); // 42
