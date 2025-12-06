// database/db_config.js
const mysql = require('mysql2');

// Database configuration for XAMPP
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',  // XAMPP default is empty password
    database: 'student_portal',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

const pool = mysql.createPool(dbConfig);
const promisePool = pool.promise();

// Test connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.log('💡 Make sure:');
        console.log('   1. MySQL is running in XAMPP');
        console.log('   2. Database "student_portal" exists');
        console.log('   3. Username: root, Password: (empty)');
        console.log('💡 To create database, open phpMyAdmin: http://localhost/phpmyadmin');
    } else {
        console.log('✅ Database connected successfully');
        connection.release();
    }
});

module.exports = { pool, promisePool, dbConfig };