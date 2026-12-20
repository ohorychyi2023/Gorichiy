/*
 * Лабораторна робота №9
 * Ініціалізація змінних. Робота з JavaScript в консолі браузера
 * Виконав: Горичий Олександр, ТК-41
 *
 * Кожне завдання обгорнуте в try...catch: помилка в одному завданні
 * (ReferenceError, TypeError) не зупиняє виконання наступних.
 */

// ===================== Завдання 1: hoisting =====================
console.log('--- Завдання 1: hoisting ---');

try {
    console.log(a); // undefined — оголошення var піднімається і ініціалізується undefined
    var a = 10;
} catch (err) {
    console.error(err.name + ': ' + err.message);
}

try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization (тимчасова мертва зона)
    let b = 20;
} catch (err) {
    console.error(err.name + ': ' + err.message);
}

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization (як і в let)
    const c = 30;
} catch (err) {
    console.error(err.name + ': ' + err.message);
}

// ===================== Завдання 2: область видимості =====================
console.log('--- Завдання 2: область видимості ---');

function testScope() {
    if (true) {
        var x = 5;    // функціональна область видимості — доступна в усій функції
        let y = 10;   // блокова — лише всередині if
        const z = 15; // блокова — лише всередині if
    }
    console.log(x); // 5

    try {
        console.log(y); // ReferenceError: y is not defined
    } catch (err) {
        console.error(err.name + ': ' + err.message);
    }

    try {
        console.log(z); // ReferenceError: z is not defined
    } catch (err) {
        console.error(err.name + ': ' + err.message);
    }
}
testScope();

// ===================== Завдання 3: приведення типів =====================
console.log('--- Завдання 3: приведення типів ---');

console.log(5 + "5");       // "55"  — + з рядком: число перетворюється на рядок, конкатенація
console.log("5" - 2);       // 3     — оператор - працює лише з числами, "5" → 5
console.log(true + false);  // 1     — true → 1, false → 0
console.log(null + 1);      // 1     — null → 0
console.log(undefined + 1); // NaN   — undefined → NaN, будь-яка дія з NaN дає NaN
console.log(0 == false);    // true  — нестроге порівняння: false → 0, 0 == 0
console.log(0 === false);   // false — строге порівняння: різні типи (number і boolean)

// ===================== Завдання 4: const та Object.freeze =====================
console.log('--- Завдання 4: const і Object.freeze() ---');

const person = {
    name: "John",
    age: 30
};

person.age = 31;            // можна: змінюємо вміст об'єкта, а не саму константу
person.city = "New York";   // можна: додаємо нову властивість
console.log(person);        // {"name":"John","age":31,"city":"New York"}

try {
    person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable.
} catch (err) {
    console.error(err.name + ': ' + err.message);
}

// Object.freeze() робить об'єкт незмінним: нові властивості не додаються,
// існуючі не змінюються і не видаляються (у нестрогому режимі — мовчки).
Object.freeze(person);
person.age = 40;
person.country = "USA";
delete person.name;
console.log(person);                   // {"name":"John","age":31,"city":"New York"} — без змін
console.log(Object.isFrozen(person));  // true

// ===================== Завдання 5: checkType =====================
console.log('--- Завдання 5: checkType(value) ---');

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));          // "number"
console.log(checkType("Hello"));     // "string"
console.log(checkType(null));        // "object" — історична особливість typeof
console.log(checkType(undefined));   // "undefined"
console.log(checkType(true));        // "boolean"
console.log(checkType(Symbol("id"))); // "symbol"
console.log(checkType(10n));         // "bigint"
console.log(checkType([1, 2, 3]));   // "object"
console.log(checkType(checkType));   // "function"
