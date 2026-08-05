const express = require('express');
const mariadb = require('mariadb');
const app = express();
const port = 3000;

const pool = mariadb.createPool({
    host: '127.0.0.1', 
    user: 'root', 
    password: 'password123',
    database: 'mariadb-lab',
    port: 3306,
    connectionLimit: 5
});

app.use(express.static('public'));
app.use(express.json());

// --- 1. CREATE TABLE (GET) ---
app.get('/createtable', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query(`CREATE TABLE IF NOT EXISTS users (
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255) NOT NULL,
            age INT NOT NULL
        )`);
        res.send('Table created successfully');
    } catch (err) {
        console.error('Database Error:', err);
        res.status(500).send('Error creating table');
    } finally {
        if (conn) conn.release();
    }
});

// --- 2. INSERT USER (POST) ---
app.post('/users', async (req, res) => { 
    let conn;
    const { name, age } = req.body;

    try {
        conn = await pool.getConnection(); 
        const result = await conn.query('INSERT INTO users (name, age) VALUES (?, ?)', [name, age]);
        
        // Return ID ที่เพิ่งสร้างกลับไปด้วย (BigInt Serialization Safe)
        res.status(201).json({ id: Number(result.insertId), name, age });
    } catch (err) {
        console.error('Insert Error:', err);
        res.status(500).send('Error inserting user to database');
    } finally {
        if (conn) conn.release();
    }
});

// --- 3. UPDATE USER (PUT) ---
app.put('/users/:id', async (req, res) => {
    let conn;
    const userId = req.params.id;
    const { name, age } = req.body;

    try {
        conn = await pool.getConnection();
        const result = await conn.query('UPDATE users SET name = ?, age = ? WHERE id = ?', [name, age, userId]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ id: Number(userId), name, age });
    } catch (err) {
        console.error('Update Error:', err);
        res.status(500).send('Error updating user');
    } finally {
        if (conn) conn.release();
    }
});

// --- 4. DELETE USER (DELETE) ---
app.delete('/users/:id', async (req, res) => {
    let conn;
    const userId = req.params.id;

    try {
        conn = await pool.getConnection();
        const result = await conn.query('DELETE FROM users WHERE id = ?', [userId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: `User ID ${userId} deleted successfully` });
    } catch (err) {
        console.error('Delete Error:', err);
        res.status(500).send('Error deleting user');
    } finally {
        if (conn) conn.release();
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});