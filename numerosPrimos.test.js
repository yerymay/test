const isPrime = require('./numerosprimos');

test('verificar que el número 7 es primo', () => {
    expect(isPrime(7)).toBe(true);
});

test('confirmar que el número 10 no es primo', () => {
    expect(isPrime(10)).toBe(false);
});

test('validar que el número 1 no se considera primo', () => {
    expect(isPrime(1)).toBe(false);
});

test('comprobar que números negativos retornan falso', () => {
    expect(isPrime(-5)).toBe(false);
});
