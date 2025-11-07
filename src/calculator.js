/**
 * calculator.js
 * Набір простих математичних функцій.
 */

/**
 * Додає два числа.
 * @param {number} a
 * @param {number} b
 * @returns {number} Сума a і b.
 */
function add(a, b) {
    return a + b;
}

/**
 * Віднімає друге число від першого.
 * @param {number} a
 * @param {number} b
 * @returns {number} Різниця a і b.
 */
function subtract(a, b) {
    return a - b;
}

/**
 * Множить два числа.
 * @param {number} a
 * @param {number} b
 * @returns {number} Добуток a і b.
 */
function multiply(a, b) {
    return a * b;
}

/**
 * Ділить перше число на друге.
 * @param {number} a
 * @param {number} b
 * @returns {number} Частка a і b.
 * @throws {Error} Якщо b дорівнює 0.
 */
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero.");
    }
    return a / b;
}

/**
 * Інтеграційна функція: Обчислює складний вираз.
 * Тест, який перевіряє, як функції працюють разом.
 * (Наприклад, (4 + 6) * 5)
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {number} Результат виразу (x + y) * z.
 */
function calculateComplex(x, y, z) {
    const sum = add(x, y); // Використовуємо add()
    const result = multiply(sum, z); // Використовуємо multiply()
    return result;
}


// Експортуємо функції для використання в тестах (для Node.js або модулів ES6)
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    calculateComplex
};