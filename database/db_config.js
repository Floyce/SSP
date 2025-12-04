// database/db_config.js
const mysql = require('mysql2');

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'student_portal',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Promise wrapper for pool
const promisePool = pool.promise();

// Test connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.log('💡 Make sure MySQL is running and database exists');
        console.log('💡 Run: mysql -u root -p < database/sql/01_create_database.sql');
    } else {
        console.log('✅ Database connected successfully');
        connection.release();
    }
});

module.exports = {
    pool,
    promisePool,
    dbConfig
};
