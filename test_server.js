// test_server.js - SIMPLE SERVER THAT WILL WORK
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 4000; // DIFFERENT PORT

// Serve static files
app.use(express.static('public'));

// SIMPLE ROUTE HANDLER THAT CAN'T FAIL
app.get('/', (req, res) => {
    res.send(`
        <h1>SSP TEST SERVER</h1>
        <p>Port: ${PORT}</p>
        <a href="/login">Test Login</a><br>
        <a href="/register">Test Register</a><br>
        <a href="/check">Check Files</a>
    `);
});

app.get('/login', (req, res) => {
    const filePath = path.join(__dirname, 'views', 'login.html');
    
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            res.send(`
                <h1>❌ ERROR reading login.html</h1>
                <p>${err.message}</p>
                <p>Path: ${filePath}</p>
                <p>File exists: ${fs.existsSync(filePath)}</p>
                <a href="/">Back</a>
            `);
        } else {
            res.send(data);
        }
    });
});

app.get('/register', (req, res) => {
    const filePath = path.join(__dirname, 'views', 'register.html');
    
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            res.send(`
                <h1>❌ ERROR reading register.html</h1>
                <p>${err.message}</p>
                <p>Path: ${filePath}</p>
                <p>File exists: ${fs.existsSync(filePath)}</p>
                <a href="/">Back</a>
            `);
        } else {
            res.send(data);
        }
    });
});

app.get('/check', (req, res) => {
    const viewsPath = path.join(__dirname, 'views');
    const files = fs.readdirSync(viewsPath);
    
    let html = '<h1>📁 Files in views/ folder</h1><ul>';
    files.forEach(file => {
        const filePath = path.join(viewsPath, file);
        const stats = fs.statSync(filePath);
        const size = stats.size;
        const exists = fs.existsSync(filePath);
        html += `<li>${file} - ${size} bytes - Exists: ${exists}</li>`;
    });
    html += '</ul><a href="/">Back</a>';
    
    res.send(html);
});

app.listen(PORT, () => {
    console.log(`✅ TEST SERVER on http://localhost:${PORT}`);
    console.log(`   This server WILL work!`);
});
