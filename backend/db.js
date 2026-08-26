import Database from 'better-sqlite3'

const db = new Database('todos.db')

if (db.name !== ':memory:') {
  console.log(`Database is on DISK at path: ${db.name}`);
} else {
  console.log("Database is running in MEMORY.");
}

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    embedding TEXT,
    due_date TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)

export default db