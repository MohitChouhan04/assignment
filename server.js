const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // For serving HTML/CSS/JS

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // set your MySQL password
    database: 'chat_app'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to MySQL database');
});

// Get all messages
app.get('/messages', (req, res) => {
    db.query('SELECT * FROM messages ORDER BY timestamp ASC', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Post a new message
app.post('/messages', (req, res) => {
    const { username, message } = req.body;
    db.query('INSERT INTO messages (username, message) VALUES (?, ?)', [username, message], (err, result) => {
        if (err) throw err;
        res.json({ id: result.insertId, username, message });
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
