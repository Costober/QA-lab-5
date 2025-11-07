const { multiply, divide } = require('../src/calculator');

describe('Integration Test 2: Sequential Operations', () => {
    // Тест, який перевіряє послідовність операцій: (8 * 3) / 6 = 4
    test('Sequential operations (multiply then divide) should work together', () => {
        // Крок 1: multiply(8, 3) = 24
        const product = multiply(8, 3); 
        
        // Крок 2: divide(24, 6) = 4
        const finalResult = divide(product, 6); 
        
        expect(finalResult).toBe(4);
    });
});