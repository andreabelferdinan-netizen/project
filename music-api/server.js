const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());
app.use('/songs', express.static('songs'));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'music_app'
});

app.get('/api/songs', (req, res) =>{
    db.query("SELECT * FROM songs", (err, results) =>{
        if(err) throw err;
        res.json(results)
    });
});

app.listen(3000, () =>{
    console.log('server berjalan di http://localhost:3000');
});