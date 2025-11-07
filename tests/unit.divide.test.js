const { divide } = require('../src/calculator');

describe('Unit Test 3: Divide Function (Error Handling)', () => {
    // Перевірка обробки помилок у функції ділення на нуль
    test('divide(10, 0) should throw an Error "Cannot divide by zero."', () => {
        // Очікуємо, що виклик функції кине помилку
        expect(() => {
            divide(10, 0);
        }).toThrow('Cannot divide by zero.');
    });
});