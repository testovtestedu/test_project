// Модуль аутентификации
function login(username, password) {
    if (username === 'admin' && password === '12345') {
        console.log('Вход выполнен');
        return true;
    } else {
        console.log('Ошибка входа');
        return false;
    }
}
module.exports = { login };
