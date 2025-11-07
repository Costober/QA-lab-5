const { add } = require('../src/calculator');

describe('Unit Test 1: Add Function', () => {
    // Перевірка базової функції додавання
    test('add(5, 7) should return 12 for simple addition', () => {
        const a = 5;
        const b = 7;
        const result = add(a, b);
        expect(result).toBe(12);
    });
});