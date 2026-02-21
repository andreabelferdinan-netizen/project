const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const secret = 'mysecretkey';

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'demo'
});

app.post('/register', async (req, res) =>{
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    try{
        await db.execute('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashed]);
        res.json({message: 'User berhasil di daftarkan'});
    } catch (err) {
        res.status(400).json({ message: 'terjadi kesalahan', error: err});
    }
});

app.post('/login', async (req, res) =>{
    const { username, password } = req.body;
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);

    if (rows.length == 0){
        return res.status(401).json({
            message: 'User tidak ditemukan'
    });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if(!valid){
        return res.status(401).json({
            message: 'kredensial salah'
        });
    }

    const token = jwt.sign({id: user.id, username: user.username}, secret, { expiresIn: '1h'});
    res.json({token});
});

function auth(req, res, next){
    const header = req.headers['authorization'];
    if(!header) return res.status(403).json({message: 'Token tidak terdeteksi'});
    
    const token = header.split(' ')[1];
    try{
        jwt.verify(token, secret);
        next();
    } catch{
        res.status(401).json({message: 'token tidak berlaku'});
    }
}

app.get('/profile', auth, (req, res) => {
    res.json({message: 'profil data dilindungi'});
});

app.listen(4000, () => console.log('server berjalan di port 4000'))
