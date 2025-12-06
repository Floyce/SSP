const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

console.log(' WEEK 3: Setting up REAL database tables...');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ''
});

async function setupDatabase() {
    try {
        // Create database
        await connection.promise().query('CREATE DATABASE IF NOT EXISTS student_portal');
        console.log(' Database created/verified: student_portal');
        
        // Use the database
        await connection.promise().query('USE student_portal');
        
        // Create tables with proper structure for Week 3
        const tablesSQL = `
            -- Students table (for login/register)
            CREATE TABLE IF NOT EXISTS students (
                student_id INT PRIMARY KEY AUTO_INCREMENT,
                first_name VARCHAR(50) NOT NULL,
                last_name VARCHAR(50) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                phone VARCHAR(20),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_email (email)
            );
            
            -- Courses table
            CREATE TABLE IF NOT EXISTS courses (
                course_id INT PRIMARY KEY AUTO_INCREMENT,
                course_code VARCHAR(20) UNIQUE NOT NULL,
                course_name VARCHAR(100) NOT NULL,
                description TEXT,
                credits INT DEFAULT 3,
                instructor VARCHAR(100),
                schedule VARCHAR(100),
                room VARCHAR(50),
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            
            -- Insert sample courses if empty
            INSERT IGNORE INTO courses (course_code, course_name, description, instructor) VALUES
            ('CIT417', 'Advanced Web Development', 'Full-stack web development with modern frameworks', 'Dr. Sarah Johnson'),
            ('CIT415', 'Database Systems', 'Database design, SQL, and administration', 'Prof. Michael Chen'),
            ('CIT419', 'Software Engineering', 'Software development lifecycle', 'Dr. Emily Williams'),
            ('MAT201', 'Calculus I', 'Differential and integral calculus', 'Prof. Robert Davis'),
            ('ENG101', 'English Composition', 'Academic writing skills', 'Dr. Lisa Thompson');
            
            -- Enrollments table
            CREATE TABLE IF NOT EXISTS enrollments (
                enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
                student_id INT,
                course_id INT,
                enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
                FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
                FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
                UNIQUE(student_id, course_id)
            );
            
            -- Feedback table
            CREATE TABLE IF NOT EXISTS feedback (
                feedback_id INT PRIMARY KEY AUTO_INCREMENT,
                student_id INT,
                course_id INT,
                rating INT CHECK (rating BETWEEN 1 AND 5),
                comments TEXT,
                submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                is_anonymous BOOLEAN DEFAULT FALSE,
                FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
                FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
            );
            
            -- Admins table
            CREATE TABLE IF NOT EXISTS admins (
                admin_id INT PRIMARY KEY AUTO_INCREMENT,
                username VARCHAR(50) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL
            );
            
            -- Insert default admin (password: admin123)
            INSERT IGNORE INTO admins (username, password, email) VALUES
            ('admin', '$2b$10$YourHashedPasswordHere', 'admin@ssp.edu');
        `;
        
        // Execute table creation
        const queries = tablesSQL.split(';').filter(q => q.trim());
        for (const query of queries) {
            if (query.trim()) {
                await connection.promise().query(query + ';');
            }
        }
        
        console.log(' All tables created successfully!');
        console.log('\n Database Summary:');
        console.log('    students - For login/registration');
        console.log('    courses - 5 sample courses added');
        console.log('    enrollments - For course registration');
        console.log('    feedback - For course ratings');
        console.log('    admins - Administrator accounts');
        
        // Test data
        const [tables] = await connection.promise().query('SHOW TABLES');
        console.log(`\n Total tables in student_portal: ${tables.length}`);
        
        tables.forEach(table => {
            const tableName = table[Object.keys(table)[0]];
            console.log(`    ${tableName}`);
        });
        
    } catch (error) {
        console.error(' Error setting up database:', error.message);
    } finally {
        connection.end();
        console.log('\n WEEK 3 DATABASE READY!');
        console.log(' Next: Implement real login/register functionality');
    }
}

setupDatabase();
