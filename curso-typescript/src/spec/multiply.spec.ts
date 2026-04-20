import { describe, test, expect } from '@jest/globals'
import { multiply } from '../multiply'

describe('multiply.ts', () => {
    test('Muiltiplicar 2 por 3 deve ser 6', () => {
        expect(multiply(2, 3)).toBe(6)
    })
    test('Não se deve multiplicar por 0', () => {
        expect(multiply(4, 0)).toBe(0)
    })
})