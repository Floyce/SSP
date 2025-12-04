const express = require('express');
const path = require('path');
const { pool } = require('./database/db_config'); // Add this line

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine
app.set('view engine', 'html');
app.engine('html', require('ejs').renderFile);
app.set('views', path.join(__dirname, 'views'));

// Database test route
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await pool.promise().query('SELECT 1 + 1 AS solution');
        res.json({ 
            success: true, 
            message: 'Database connection successful', 
            data: rows 
        });
    } catch (error) {
        res.json({ 
            success: false, 
            message: 'Database connection failed', 
            error: error.message 
        });
    }
});

// Routes (keep your existing routes)
app.get('/', (req, res) => {
    res.render('home');
});

app.get('/login', (req, res) => {
    res.render('login');
});

app.get('/register', (req, res) => {
    res.render('register');
});

app.get('/about', (req, res) => {
    res.render('about');
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ SSP running at http://localhost:${PORT}`);
    console.log(`📅 Week: 2 - Database Schema Design`);
    console.log(`🗄️  Database: student_portal`);
    console.log(`💡 Test database: http://localhost:${PORT}/test-db`);
});