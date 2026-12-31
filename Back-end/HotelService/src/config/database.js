
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    charset: 'utf8mb4',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    allowPublicKeyRetrieval: true
});

const connectDB = async () => {
    try {
        const connection = await pool.getConnection();

        console.log('MySQL connected successfully!');

        connection.release();
    } catch (error) {
        console.error('MySQL connection error:', error.message);
        throw error;
    }
};

module.exports = {
    pool,
    connectDB
};
