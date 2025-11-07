const { subtract } = require('../src/calculator');

describe('Unit Test 2: Subtract Function', () => {
    // Перевірка функції віднімання (включно з негативними числами)
    test('subtract(10, 15) should handle negative results correctly', () => {
        const result = subtract(10, 15);
        expect(result).toBe(-5);
    });
});