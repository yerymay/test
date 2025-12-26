function authLogin(username, password) {
    if (!username || !password) {
        return false;
    }

    const validUser = "yerymay";
    const validPassword = "yerymay123";

    return username === validUser && password === validPassword;
}

module.exports = authLogin;
