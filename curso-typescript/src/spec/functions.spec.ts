import { describe, expect, it, test } from '@jest/globals';
import { sum } from '../functions';

describe('Soma', () => {
    test('Somar 5 + 3 é igual a 8', () => {
        expect(sum(5, 3)).toBe(8);
     });
    test('deve somar com número negativo', () => {
        expect(sum(-1, 4)).toBe(3);
    });
});