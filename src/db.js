const Database = require('better-sqlite3');
const path = require('path');
const os = require('os');

const dbPath = path.join(os.homedir(), '.prompt-vault.db');
const db = new Database(dbPath);

db.exec(`CREATE TABLE IF NOT EXISTS prompts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  tags TEXT DEFAULT '',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

module.exports = {
  addPrompt(text, tags = []) {
    const stmt = db.prepare('INSERT INTO prompts (text, tags) VALUES (?, ?)');
    return stmt.run(text, tags.join(',')).lastInsertRowid;
  },
  search(query) {
    return db.prepare('SELECT * FROM prompts WHERE text LIKE ?').all(`%${query}%`);
  },
  listByTag(tag) {
    return db.prepare('SELECT * FROM prompts WHERE tags LIKE ?').all(`%${tag}%`);
  },
  listAll() {
    return db.prepare('SELECT * FROM prompts ORDER BY created_at DESC').all();
  }
};
