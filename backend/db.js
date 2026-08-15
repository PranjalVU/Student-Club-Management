const mysql = require('mysql2');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'pranjal28',
    database: process.env.DB_NAME || 'student_club_db',
    charset: 'utf8mb4',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connection on startup
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.error('👉 Make sure MySQL is running and password is correct.');
    } else {
        console.log('✅ Connected to MySQL Database (student_club_db pool ready)');
        connection.release();
    }
});

module.exports = pool;