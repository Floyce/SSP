// server.js - WEEK 3: REAL SERVER-SIDE SCRIPTING
const express = require('express');
const path = require('path');
const fs = require('fs');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const session = require('express-session');

const app = express();
const PORT = 3000;

// ===== DATABASE CONNECTION =====
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'student_portal'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.log('💡 Run: node week3_setup.js to create database');
    } else {
        console.log('✅ Database connected: student_portal');
        
        // Test connection
        db.query('SELECT COUNT(*) as student_count FROM students', (err, results) => {
            if (!err) {
                console.log(`📊 Students in database: ${results[0].student_count}`);
            }
        });
    }
});

// ===== MIDDLEWARE =====
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session middleware
app.use(session({
    secret: 'ssp_week3_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));

// ===== HELPER FUNCTIONS =====

// Serve HTML files
const serveHTML = (filename) => (req, res) => {
    const filePath = path.join(__dirname, 'views', filename);
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error loading page');
        } else {
            res.send(data);
        }
    });
};

// Check if user is logged in
const requireLogin = (req, res, next) => {
    if (req.session.studentId) {
        next();
    } else {
        res.redirect('/login');
    }
};

// ===== ROUTES =====

// Homepage
app.get('/', (req, res) => {
    if (req.session.studentId) {
        // If logged in, redirect to dashboard
        res.redirect('/dashboard');
    } else {
        serveHTML('home.html')(req, res);
    }
});

// Login page
app.get('/login', (req, res) => {
    if (req.session.studentId) {
        res.redirect('/dashboard');
    } else {
        serveHTML('login.html')(req, res);
    }
});

// Register page
app.get('/register', (req, res) => {
    if (req.session.studentId) {
        res.redirect('/dashboard');
    } else {
        serveHTML('register.html')(req, res);
    }
});

// About page
app.get('/about', serveHTML('about.html'));

// Dashboard preview
app.get('/dashboard-preview', serveHTML('dashboard.html'));

// ===== WEEK 3: REAL AUTHENTICATION =====

// REAL Login - POST
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    console.log(`🔐 Login attempt: ${email}`);
    
    // Validation
    if (!email || !password) {
        return res.json({ success: false, message: 'Please fill in all fields' });
    }
    
    try {
        // Check if student exists
        const [students] = await db.promise().query(
            'SELECT * FROM students WHERE email = ?', 
            [email]
        );
        
        if (students.length === 0) {
            return res.json({ 
                success: false, 
                message: 'No account found with this email' 
            });
        }
        
        const student = students[0];
        
        // Week 3: Compare passwords (in Week 2, passwords aren't hashed yet)
        // For now, we'll do direct comparison since we haven't hashed passwords yet
        const passwordMatch = password === student.password; // TEMPORARY - will be bcrypt in Week 4
        
        if (!passwordMatch) {
            return res.json({ 
                success: false, 
                message: 'Incorrect password' 
            });
        }
        
        // Create session
        req.session.studentId = student.student_id;
        req.session.studentName = `${student.first_name} ${student.last_name}`;
        req.session.studentEmail = student.email;
        
        console.log(`✅ Login successful: ${student.first_name} ${student.last_name}`);
        
        res.json({ 
            success: true, 
            message: 'Login successful!',
            redirect: '/dashboard'
        });
        
    } catch (error) {
        console.error('Login error:', error);
        res.json({ 
            success: false, 
            message: 'Server error during login' 
        });
    }
});

// REAL Register - POST
app.post('/register', async (req, res) => {
    const { first_name, last_name, email, password, phone } = req.body;
    
    console.log(`📝 Registration attempt: ${first_name} ${last_name} (${email})`);
    
    // Validation
    if (!first_name || !last_name || !email || !password) {
        return res.json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }
    
    if (password.length < 6) {
        return res.json({ 
            success: false, 
            message: 'Password must be at least 6 characters' 
        });
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return res.json({ 
            success: false, 
            message: 'Please enter a valid email address' 
        });
    }
    
    try {
        // Check if email already exists
        const [existing] = await db.promise().query(
            'SELECT student_id FROM students WHERE email = ?',
            [email]
        );
        
        if (existing.length > 0) {
            return res.json({ 
                success: false, 
                message: 'Email already registered' 
            });
        }
        
        // Week 3: Store password directly (will hash in Week 4)
        // For now, we store as plain text (we'll fix this in Week 4)
        const hashedPassword = password; // TEMPORARY - will be bcrypt in Week 4
        
        // Insert into database
        const [result] = await db.promise().query(
            `INSERT INTO students (first_name, last_name, email, password, phone) 
             VALUES (?, ?, ?, ?, ?)`,
            [first_name, last_name, email, hashedPassword, phone || null]
        );
        
        console.log(`✅ Student registered: ${first_name} ${last_name}, ID: ${result.insertId}`);
        
        // Create session
        req.session.studentId = result.insertId;
        req.session.studentName = `${first_name} ${last_name}`;
        req.session.studentEmail = email;
        
        res.json({ 
            success: true, 
            message: 'Registration successful!',
            redirect: '/dashboard'
        });
        
    } catch (error) {
        console.error('Registration error:', error);
        res.json({ 
            success: false, 
            message: 'Server error during registration' 
        });
    }
});

// ===== WEEK 3: REAL DASHBOARD =====

// REAL Dashboard (protected)
app.get('/dashboard', requireLogin, async (req, res) => {
    try {
        // Get student info
        const [students] = await db.promise().query(
            'SELECT * FROM students WHERE student_id = ?',
            [req.session.studentId]
        );
        
        if (students.length === 0) {
            req.session.destroy();
            return res.redirect('/login');
        }
        
        const student = students[0];
        
        // Get enrolled courses
        const [enrollments] = await db.promise().query(`
            SELECT c.*, e.status, e.enrollment_date 
            FROM enrollments e 
            JOIN courses c ON e.course_id = c.course_id 
            WHERE e.student_id = ?`,
            [req.session.studentId]
        );
        
        // Get available courses
        const [availableCourses] = await db.promise().query(`
            SELECT * FROM courses 
            WHERE course_id NOT IN (
                SELECT course_id FROM enrollments WHERE student_id = ?
            )
            AND is_active = TRUE
            LIMIT 5`,
            [req.session.studentId]
        );
        
        // Render dashboard
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Dashboard - SSP Week 3</title>
                <link rel="stylesheet" href="/css/style.css">
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
                <style>
                    .dashboard-header {
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        padding: 2rem;
                        border-radius: var(--border-radius);
                        margin-bottom: 2rem;
                    }
                    .welcome-text {
                        font-size: 2rem;
                        margin-bottom: 0.5rem;
                    }
                    .dashboard-stats {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                        gap: 1.5rem;
                        margin: 2rem 0;
                    }
                    .stat-card {
                        background: white;
                        padding: 1.5rem;
                        border-radius: var(--border-radius);
                        box-shadow: var(--box-shadow);
                        text-align: center;
                    }
                    .stat-number {
                        font-size: 2.5rem;
                        font-weight: 800;
                        color: var(--primary);
                        margin: 0.5rem 0;
                    }
                    .course-card {
                        background: white;
                        border-radius: var(--border-radius);
                        padding: 1.5rem;
                        margin: 1rem 0;
                        box-shadow: var(--box-shadow);
                        border-left: 4px solid var(--primary);
                    }
                    .logout-btn {
                        background: var(--danger);
                        color: white;
                        padding: 0.5rem 1.5rem;
                        border-radius: var(--border-radius);
                        text-decoration: none;
                        display: inline-block;
                        margin-top: 1rem;
                    }
                </style>
            </head>
            <body>
                <nav>
                    <div class="logo">
                        <span>SSP</span>
                        <small style="font-size: 0.8rem; color: var(--gray);">Dashboard</small>
                    </div>
                    <ul>
                        <li><a href="/dashboard" class="active"><i class="fas fa-home"></i> Dashboard</a></li>
                        <li><a href="/courses"><i class="fas fa-book"></i> Courses</a></li>
                        <li><a href="/profile"><i class="fas fa-user"></i> Profile</a></li>
                        <li><a href="/logout" class="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
                    </ul>
                </nav>

                <main>
                    <div class="dashboard-header">
                        <h1 class="welcome-text">👋 Welcome, ${student.first_name}!</h1>
                        <p>Student ID: ${student.student_id} | Email: ${student.email}</p>
                        <p><i class="fas fa-calendar"></i> Member since: ${new Date(student.created_at).toLocaleDateString()}</p>
                    </div>

                    <div class="alert alert-success">
                        <i class="fas fa-check-circle"></i> 
                        <strong>WEEK 3 SUCCESS!</strong> You are now logged in with REAL database authentication!
                    </div>

                    <h2><i class="fas fa-chart-line"></i> Your Academic Overview</h2>
                    <div class="dashboard-stats">
                        <div class="stat-card">
                            <i class="fas fa-book-open" style="font-size: 2rem; color: var(--primary);"></i>
                            <div class="stat-number">${enrollments.length}</div>
                            <p>Enrolled Courses</p>
                        </div>
                        
                        <div class="stat-card">
                            <i class="fas fa-clock" style="font-size: 2rem; color: var(--success);"></i>
                            <div class="stat-number">${enrollments.length * 3}</div>
                            <p>Credit Hours</p>
                        </div>
                        
                        <div class="stat-card">
                            <i class="fas fa-star" style="font-size: 2rem; color: var(--warning);"></i>
                            <div class="stat-number">4.0</div>
                            <p>Current GPA</p>
                        </div>
                        
                        <div class="stat-card">
                            <i class="fas fa-calendar-check" style="font-size: 2rem; color: var(--secondary);"></i>
                            <div class="stat-number">100%</div>
                            <p>Attendance</p>
                        </div>
                    </div>

                    <h2><i class="fas fa-clipboard-list"></i> Your Courses</h2>
                    ${enrollments.length > 0 ? enrollments.map(course => `
                        <div class="course-card">
                            <h3>${course.course_code}: ${course.course_name}</h3>
                            <p>${course.description || 'No description available'}</p>
                            <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                                <span><i class="fas fa-user-tie"></i> ${course.instructor || 'TBA'}</span>
                                <span><i class="fas fa-clock"></i> ${course.credits || 3} credits</span>
                                <span class="badge ${course.status === 'approved' ? 'badge-success' : 'badge-warning'}">
                                    ${course.status}
                                </span>
                            </div>
                        </div>
                    `).join('') : `
                        <div class="alert alert-info">
                            <i class="fas fa-info-circle"></i> 
                            You haven't enrolled in any courses yet. 
                            <a href="/courses" style="color: var(--primary); font-weight: 600;">Browse available courses →</a>
                        </div>
                    `}

                    <h2 style="margin-top: 2rem;"><i class="fas fa-graduation-cap"></i> Available Courses</h2>
                    ${availableCourses.length > 0 ? availableCourses.map(course => `
                        <div class="course-card" style="border-color: var(--success);">
                            <h3>${course.course_code}: ${course.course_name}</h3>
                            <p>${course.description || 'No description available'}</p>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                                <div>
                                    <span><i class="fas fa-user-tie"></i> ${course.instructor || 'TBA'}</span>
                                    <span style="margin-left: 1rem;"><i class="fas fa-clock"></i> ${course.credits || 3} credits</span>
                                </div>
                                <button class="btn" onclick="enrollInCourse(${course.course_id})">
                                    <i class="fas fa-plus"></i> Enroll
                                </button>
                            </div>
                        </div>
                    `).join('') : `
                        <div class="alert alert-info">
                            <i class="fas fa-info-circle"></i> 
                            No more courses available for enrollment.
                        </div>
                    `}

                    <div style="margin: 3rem 0; padding: 2rem; background: var(--light); border-radius: var(--border-radius);">
                        <h3><i class="fas fa-database"></i> Week 3 Achievement</h3>
                        <p>You are now <strong>authenticated with the database</strong>! Here's what's happening:</p>
                        <ul style="margin-top: 1rem;">
                            <li>✅ Your account is stored in the <strong>students</strong> table</li>
                            <li>✅ Your session is maintained server-side</li>
                            <li>✅ Course data is fetched from <strong>courses</strong> table</li>
                            <li>✅ Enrollment data will go to <strong>enrollments</strong> table</li>
                        </ul>
                    </div>

                    <script>
                        function enrollInCourse(courseId) {
                            if (confirm('Enroll in this course?')) {
                                fetch('/enroll', {
                                    method: 'POST',
                                    headers: {'Content-Type': 'application/json'},
                                    body: JSON.stringify({ course_id: courseId })
                                })
                                .then(r => r.json())
                                .then(data => {
                                    if (data.success) {
                                        alert('Enrollment request submitted!');
                                        location.reload();
                                    } else {
                                        alert('Error: ' + data.message);
                                    }
                                });
                            }
                        }
                    </script>
                </main>

                <footer>
                    <div class="footer-content">
                        <h3 style="color: white;">Student Dashboard - SSP Week 3</h3>
                        <p>Real database authentication implemented | Student ID: ${student.student_id}</p>
                        <p style="margin-top: 0.5rem; color: #aaa; font-size: 0.9rem;">
                            <i class="fas fa-database"></i> Connected to MySQL | <i class="fas fa-code"></i> Session Active
                        </p>
                    </div>
                </footer>
            </body>
            </html>
        `);
        
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).send('Error loading dashboard');
    }
});

// ===== OTHER WEEK 3 ROUTES =====

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Enroll in course
app.post('/enroll', requireLogin, async (req, res) => {
    const { course_id } = req.body;
    
    try {
        await db.promise().query(
            'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',
            [req.session.studentId, course_id]
        );
        
        res.json({ 
            success: true, 
            message: 'Enrollment request submitted successfully!' 
        });
        
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.json({ 
                success: false, 
                message: 'You are already enrolled in this course' 
            });
        } else {
            console.error('Enrollment error:', error);
            res.json({ 
                success: false, 
                message: 'Error enrolling in course' 
            });
        }
    }
});

// Profile page
app.get('/profile', requireLogin, async (req, res) => {
    const [students] = await db.promise().query(
        'SELECT * FROM students WHERE student_id = ?',
        [req.session.studentId]
    );
    
    if (students.length === 0) {
        return res.redirect('/logout');
    }
    
    const student = students[0];
    
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Profile - SSP</title>
            <link rel="stylesheet" href="/css/style.css">
        </head>
        <body>
            <nav>
                <div class="logo">SSP Profile</div>
                <ul>
                    <li><a href="/dashboard">Dashboard</a></li>
                    <li><a href="/profile" class="active">Profile</a></li>
                    <li><a href="/logout">Logout</a></li>
                </ul>
            </nav>
            <main style="max-width: 600px; margin: 2rem auto;">
                <h1>👤 Your Profile</h1>
                <div class="card">
                    <h3>Student Information</h3>
                    <p><strong>Name:</strong> ${student.first_name} ${student.last_name}</p>
                    <p><strong>Email:</strong> ${student.email}</p>
                    <p><strong>Phone:</strong> ${student.phone || 'Not provided'}</p>
                    <p><strong>Student ID:</strong> ${student.student_id}</p>
                    <p><strong>Member since:</strong> ${new Date(student.created_at).toLocaleDateString()}</p>
                </div>
                <a href="/dashboard" class="btn">Back to Dashboard</a>
            </main>
        </body>
        </html>
    `);
});

// ===== UTILITY ROUTES =====

// Database test
app.get('/db-test', (req, res) => {
    db.query('SELECT COUNT(*) as student_count FROM students', (err, results) => {
        if (err) {
            res.json({ success: false, error: err.message });
        } else {
            res.json({ 
                success: true, 
                student_count: results[0].student_count,
                message: 'Database is working with real data!',
                week: 'Week 3 - Server-side Scripting',
                note: 'Check /dashboard for personalized content'
            });
        }
    });
});

// Debug info
app.get('/debug', (req, res) => {
    res.json({
        project: 'SSP - Week 3',
        status: 'Server-side Scripting Active',
        session: req.session.studentId ? {
            studentId: req.session.studentId,
            studentName: req.session.studentName,
            loggedIn: true
        } : { loggedIn: false },
        routes: [
            { path: '/', methods: ['GET'], description: 'Homepage' },
            { path: '/login', methods: ['GET', 'POST'], description: 'Login (real auth)' },
            { path: '/register', methods: ['GET', 'POST'], description: 'Register (real DB insert)' },
            { path: '/dashboard', methods: ['GET'], description: 'Personalized dashboard' },
            { path: '/profile', methods: ['GET'], description: 'Student profile' },
            { path: '/logout', methods: ['GET'], description: 'Logout' },
            { path: '/db-test', methods: ['GET'], description: 'Database test' }
        ]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ============================================
    🚀 SSP - WEEK 3: SERVER-SIDE SCRIPTING
    ============================================
    ✅ SERVER: http://localhost:${PORT}
    
    🔐 REAL AUTHENTICATION:
        Login:    http://localhost:${PORT}/login
        Register: http://localhost:${PORT}/register
        Dashboard: http://localhost:${PORT}/dashboard
    
    📊 DATABASE INTEGRATION:
        • Real student accounts in database
        • Session management
        • Personalized dashboard
        • Course enrollment system
    
    🎯 WEEK 3 FEATURES:
        ✅ Real login with database check
        ✅ Real registration with database insert  
        ✅ Personalized welcome messages
        ✅ Session management
        ✅ Protected routes
        ✅ Course enrollment
    
    💡 TEST ACCOUNTS (after registration):
        • Register a new account
        • Login with that account
        • See personalized dashboard
        • Try enrolling in courses
    
    ============================================
    `);
});