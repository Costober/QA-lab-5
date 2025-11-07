const { calculateComplex } = require('../src/calculator');

describe('Integration Test 1: calculateComplex Function', () => {
    // Тест, який перевіряє, як add() та multiply() працюють разом: (4 + 6) * 5
    test('calculateComplex(4, 6, 5) should correctly integrate add and multiply (result 50)', () => {
        const result = calculateComplex(4, 6, 5);
        expect(result).toBe(50);
    });
});