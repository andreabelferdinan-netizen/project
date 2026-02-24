const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();

// Middleware - order matters!
app.use(cors());
app.use(express.json());
app.use('/songs', express.static('songs'));

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'music_app'
});

app.get('/api/songs', async  (req, res) => {
    try {
        const [results] = await db.query("SELECT * FROM songs");
        res.json(results);
    } catch (err) {
        console.error('Error fetching songs:', err);
        res.status(500).json({ error: 'Failed to fetch songs' });
    }
});

app.listen(3000, () => {
    console.log('server berjalan di http://localhost:3000');
});