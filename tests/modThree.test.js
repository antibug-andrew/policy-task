import { modThree, modThreeFromBits } from '../src/lib/modThree.js';
describe('modThree FSM', () => {
    test('handles empty string as 0', () => {
        expect(modThree('')).toBe(0);
    });
    test('example values', () => {
        expect(modThree('1101')).toBe(1); // 13 % 3 = 1
        expect(modThree('1110')).toBe(2); // 14 % 3 = 2
        expect(modThree('1111')).toBe(0); // 15 % 3 = 0
    });
    test('various numbers', () => {
        const cases = [
            [0, '0'],
            [1, '1'],
            [2, '10'],
            [0, '11'],
            [2, '1010'],
            [1, '1000001'],
            [0, '1001']
        ];
        for (const [expected, input] of cases) {
            expect(modThree(input)).toBe(expected);
        }
    });
    test('iterable bits API', () => {
        const remainder = modThreeFromBits([1, 1, 0, 1]);
        expect(remainder).toBe(1);
    });
    test('invalid input', () => {
        expect(() => modThree('102')).toThrow();
    });
});
