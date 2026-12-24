
const db = require('../db');

// Register: Insert user into database
function createUser(username, phonenumber, email, passwordHash) {
    return db.prepare(`
        INSERT INTO users
        (username, phonenumber, email, password)
        VALUES (?, ?, ?, ?)
    `).run(
        username,
        phonenumber,
        email,
        passwordHash
    );
}

// Login: Find user by username or email
function findUser(login) {
    return db.prepare(`
        SELECT * FROM users
        WHERE username = ? OR email = ?
    `).get(login, login);
}

module.exports = {
    createUser,
    findUser
};
