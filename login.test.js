const authLogin = require('./login');

test('autenticación exitosa con credenciales válidas', () => {
    expect(authLogin("yerymay", "yerymay123")).toBe(true);
});

test('fallo de autenticación por contraseña incorrecta', () => {
    expect(authLogin("yerymay", "clave_error")).toBe(false);
});

test('fallo de autenticación por usuario inválido', () => {
    expect(authLogin("usuario_ajeno", "yerymay123")).toBe(false);
});

test('acceso rechazado por campos vacíos o nulos', () => {
    expect(authLogin("", "")).toBe(false);
});
