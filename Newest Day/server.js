const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Creates/opens local SQLite database file
const db = new sqlite3.Database('./users.db', (err) => {
  if (err) console.error(err.message);
  console.log('Connected to local users.db');
});

// Create users table if it doesn't exist
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  )
`);

// Sign Up route
app.post('/signup', (req, res) => {
  const { username, password } = req.body;
  db.run(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, password],
    function (err) {
      if (err) {
        return res.status(400).json({ error: 'Username already exists.' });
      }
      res.json({ message: `Account created for ${username}!` });
    }
  );
});

// Sign In route
app.post('/signin', (req, res) => {
  const { username, password } = req.body;
  db.get(
    'SELECT * FROM users WHERE username = ? AND password = ?',
    [username, password],
    (err, row) => {
      if (err) return res.status(500).json({ error: 'Database error.' });
      if (!row) return res.status(401).json({ error: 'Invalid username or password.' });
      res.json({ message: `Welcome back, ${row.username}!` });
    }
  );
});

app.listen(3000, () => {
  console.log('Auth server running at http://localhost:3000');
});