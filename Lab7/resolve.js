const mariadb = require('mariadb');

const pool = mariadb.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: 'password123',
    database: 'mariadb-lab',
    port: 3306,
    connectionLimit: 5
});

const resolvers = {
    getUser: async ({ id }) => {
        let conn;
        try {
            conn = await pool.getConnection();
            const rows = await conn.query('SELECT id, name FROM users WHERE id = ?', [id]);
            return rows[0]; 
        } catch (err) {
            console.error('Error fetching user:', err);
            throw err;
        } finally {
            if (conn) conn.release();
        }
    },

    getUsers: async () => {
        let conn;
        try {
            conn = await pool.getConnection();
            const rows = await conn.query('SELECT id, name FROM users');
            return rows;
        } catch (err) {
            console.error('Error fetching users:', err);
            throw err;
        } finally {
            if (conn) conn.release();
        }
    }
};

module.exports = resolvers;