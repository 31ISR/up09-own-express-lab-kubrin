const Database = require('better-sqlite3')
const db = new Database('database.db') // создаёт файл автоматически

// Создаём таблицы при первом запуске

db.prepare(`
    CREATE TABLE IF NOT EXISTS User (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        email TEXT UNIQUE NOT NULL,
        password  TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT "user",
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
        
`).run()

db.prepare(`
    CREATE TABLE IF NOT EXISTS Posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT UNIQUE NOT NULL,
        description TEXT NOT NULL,
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        createdBy INTEGER NOT NULL,
        FOREIGN KEY (createdBy) REFERENCES User (id) ON DELETE CASCADE
    ) 
`).run()

db.prepare(`
    CREATE TABLE IF NOT EXISTS Comment(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PostsId INTEGER NOT NULL,
        UserId INTEGER NOT NULL,
        FOREIGN KEY (PostsId) REFERENCES Posts (id) ON DELETE CASCADE,
        FOREIGN KEY (UserId) REFERENCES User (id) ON DELETE CASCADE

    )
    `).run()

module.exports = db