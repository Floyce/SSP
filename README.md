@'
# 🎓 Student Services Portal (SSP) - CIT 417 Project

![SSP Logo](https://img.shields.io/badge/SSP-Student_Services_Portal-blue)
![Week](https://img.shields.io/badge/Week-2-green)
![Status](https://img.shields.io/badge/Status-Complete-success)

Welcome to the **Student Services Portal** - a web application built as part of CIT 417 coursework! This is a 10-week project where we build a complete student management system from scratch.

## 🚀 Live Demo
- **Local:** http://localhost:3000
- **GitHub:** [Your Repo Link Here]

## 📅 Project Timeline
| Week | Topic | Status |
|------|-------|--------|
| 1 | Static Homepage Setup | ✅ Complete |
| 2 | **Database Schema Design** | ✅ **COMPLETE!** |
| 3 | Server-side Scripting | 📅 Next |
| 4 | Form Handling & Validation | Coming Soon |
| 5 | CRUD Operations | Coming Soon |
| 6 | Authentication & Sessions | Coming Soon |
| 7 | Database Integration | Coming Soon |
| 8 | Admin Panel | Coming Soon |
| 9 | AJAX & Interactivity | Coming Soon |
| 10 | Deployment | Coming Soon |

## 🏗️ What We Built This Week (Week 2)

### 🎯 **Week 2 Goal:** Database Schema Design
We designed and implemented a complete database structure for the portal!

### 📊 **Database Schema:**
student_portal/
├── 👨‍🎓 students (Store student information)
├── 📚 courses (Course catalog)
├── 📝 enrollments (Student course enrollments)
├── 💬 feedback (Course ratings & comments)
└── 👨‍💼 admins (Administrator accounts)

text

### 🖥️ **Pages Created:**
1. **🏠 Homepage** (`/`) - Welcome screen with navigation
2. **🔐 Login Page** (`/login`) - Student login with form validation
3. **📝 Register Page** (`/register`) - New account creation
4. **ℹ️ About Page** (`/about`) - Project information

### ✨ **Cool Features Added:**
- ✅ **Form Validation** - Login & register forms check your input
- ✅ **Database Connection** - Connected to MySQL database
- ✅ **Navigation** - All pages link to each other
- ✅ **Responsive Design** - Looks good on phones & computers
- ✅ **Preview Mode** - Forms show what Week 3/4 will do

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL (via XAMPP)
- **Tools:** VS Code, Git, GitHub

## 📁 Project Structure
SSP/
├── 📂 public/ # Static files (CSS, JS, images)
│ └── 📂 css/
│ └── style.css # All our styling
├── 📂 views/ # HTML pages
│ ├── home.html # Homepage
│ ├── login.html # Login page
│ ├── register.html # Registration page
│ └── about.html # About page
├── 📂 database/ # Database stuff
│ ├── 📂 sql1/ # SQL scripts
│ └── db_config.js # Database connection
├── server.js # Main server file
├── package.json # Project dependencies
└── README.md # This file! 📖

text

## 🚀 How to Run This Project

### **Step 1: Clone the Repository**
```bash
git clone https://github.com/yourusername/SSP.git
cd SSP
Step 2: Install Dependencies
bash
npm install
Step 3: Start MySQL (XAMPP)
Open XAMPP Control Panel

Start MySQL (make it green!)

(Optional) Start Apache if you want phpMyAdmin

Step 4: Create Database
Option A: Automatic (Easiest)

Visit: http://localhost:3000/setup-db

Option B: Manual (via phpMyAdmin)

Go to: http://localhost/phpmyadmin

Create database: student_portal

Run SQL files from database/sql1/ folder

Step 5: Run the Server
bash
npm start
Step 6: Open in Browser
🌐 Visit: http://localhost:3000

🧪 Testing What We Built
Test All Pages:
Home: http://localhost:3000/

Login: http://localhost:3000/login (try submitting!)

Register: http://localhost:3000/register (fill the form!)

About: http://localhost:3000/about

Test Database Connection:
DB Test: http://localhost:3000/db-test

Debug Info: http://localhost:3000/debug

Try Form Submissions:
Go to /login and enter email/password

Go to /register and create a student profile

Watch the preview messages - this is what Week 3 will do for real!

📊 Database Details
Tables We Created:
Table	Purpose	Key Fields
students	Student accounts	student_id, email, password
courses	Available courses	course_id, course_code, name
enrollments	Who's taking what	student_id, course_id
feedback	Course ratings	student_id, course_id, rating
admins	Administrator accounts	admin_id, username, password
Check Database Contents:
sql
-- In phpMyAdmin or MySQL console:
USE student_portal;
SHOW TABLES;
SELECT * FROM students;
🎮 Fun Features to Try
1. Form Validation
Try submitting empty forms

Enter invalid email (like "hello@com")

Use short password (less than 6 characters)

Watch the error messages appear!

2. Navigation
Click all links in the navigation bar

Notice the active page highlight

Test the "Back to Home" links

3. Preview Mode
Submit login/register forms

See the preview of Week 3/4 functionality

Check the console for logged data

🤔 Common Issues & Fixes
Issue: "Cannot GET /login"
Fix: Make sure server is running (npm start) and HTML files exist in views/ folder.

Issue: MySQL won't start in XAMPP
Fix: Run XAMPP as Administrator or change MySQL port to 3307.

Issue: Pages show old content
Fix: Clear browser cache (Ctrl+Shift+Delete → All time → Clear).

Issue: Database connection fails
Fix: Create database first via http://localhost:3000/setup-db

📚 What I Learned This Week
Technical Skills:
✅ Designing database schemas with MySQL

✅ Creating relationships between tables

✅ Setting up Express.js routes

✅ Implementing form validation

✅ Connecting Node.js to MySQL

Problem Solving:
🔧 Fixed server routing issues

🔧 Solved MySQL connection problems

🔧 Debugged HTML file loading

🔧 Learned about browser cache issues

👥 Team
Developer: FLOYCE SHITANDI👨‍💻

Course: CIT 417 - Data Driven Websites

Instructor: Dr. Omuono

📝 Week 2 Commit Message
text
Week 2: Complete database schema design

✅ COMPLETED:
- Created all HTML pages (home, login, register, about)
- Implemented responsive CSS styling
- Added form validation for login and registration
- Designed MySQL database schema (5 tables)
- Established database connection
- Created form handlers ready for Week 3/4
- Added navigation between all pages

📊 Database Schema:
- students: Student information
- courses: Course catalog  
- enrollments: Course enrollments
- feedback: Course ratings and comments
- admins: Administrator accounts

🔧 Technical Implementation:
- Express.js server with routing
- MySQL connection with XAMPP
- Client-side form validation
- Preview for Week 3/4 server-side scripting

📅 Ready for Week 3: Server-side scripting with database integration
🚀 What's Next? (Week 3 Preview)
Week 3: Server-side Scripting
🔐 Real login authentication (check against database)

👋 Personalized welcome messages

📊 Display dynamic content from database

🛡️ Server-side validation

💾 Store sessions for logged-in users

Get ready for: Actually storing student accounts in the database!

⭐ Star this repo if you like the project!
🐛 Found a bug? Open an issue!
💡 Have suggestions? Pull requests welcome!

*Built with ❤️ for CIT 417 - Week by week, feature by feature!*
'@ | Out-File -FilePath "README.md" -Encoding UTF8 -Force

text

## **Step 2: Create a .gitignore if not exists**

```powershell
# Create .gitignore if missing
if (-not (Test-Path ".gitignore")) {
    @'
# Dependencies
node_modules/

# Environment variables
.env
.env.local

# Database
*.db
*.sqlite
ssp_database.db

# Logs
*.log
npm-debug.log*

# Runtime data
*.pid
*.seed

# Directory for instrumented libs generated by jscoverage/JSCover
lib-cov

# Coverage directory used by tools like istanbul
coverage/

# nyc test coverage
.nyc_output

# Grunt intermediate storage (http://gruntjs.com/creating-plugins#storing-task-files)
.grunt

# node-waf configuration
.lock-wscript

# Compiled binary addons (http://nodejs.org/api/addons.html)
build/Release

# Dependency directories
node_modules/
jspm_packages/

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# OS files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/
*.swp
*.swo

# Temporary files
*.tmp
*.temp

# Uploads
public/uploads/
'@ | Out-File -FilePath ".gitignore" -Encoding UTF8 -Force
}
Step 3: Add and Commit Everything
powershell
# Check status first
git status

# Add everything
git add .

# Check what's being added
git status

# Make a SUPER CLEAR commit for Week 2
git commit -m "🎉 WEEK 2 COMPLETE: Database Schema Design

📅 WEEK 2: DATABASE SCHEMA DESIGN - COMPLETE!

✅ WHAT WE BUILT:
────────────────────
🏠 PAGES:
• Homepage (/) - Welcome screen with project overview
• Login (/login) - Student login with form validation  
• Register (/register) - New account creation with validation
• About (/about) - Project information page

🗄️ DATABASE:
• Designed 5-table schema for student_portal
• students table - Student accounts
• courses table - Course catalog
• enrollments table - Course registrations
• feedback table - Course ratings
• admins table - Administrator accounts

🔧 FEATURES:
• Full navigation between all pages
• Form validation (email format, password strength)
• Database connection to MySQL
• Preview mode for Week 3/4 functionality
• Responsive CSS styling

🛠️ TECHNICAL:
• Express.js server with proper routing
• MySQL integration via mysql2 package
• Client-side JavaScript validation
• XAMPP setup for local database
• File-based HTML serving

📊 DATABASE SCHEMA:
────────────────────
1. students (student_id, first_name, last_name, email, password, phone)
2. courses (course_id, course_code, course_name, description, credits)
3. enrollments (enrollment_id, student_id, course_id, status)
4. feedback (feedback_id, student_id, course_id, rating, comments)
5. admins (admin_id, username, password, email)

🚀 TESTING:
────────────────────
• All pages load correctly
• Form validation works
• Database connection established
• Navigation links functional
• Preview forms show Week 3/4 plans

📁 FILES CREATED/MODIFIED:
────────────────────
• README.md - Complete project documentation
• server.js - Updated with database integration
• views/login.html - Complete login page
• views/register.html - Complete registration page
• views/home.html - Updated navigation
• database/ - All SQL scripts and config
• package.json - Added mysql2 dependency

🎯 NEXT: WEEK 3 - Server-side scripting with real database operations!
────────────────────
Ready to implement actual login authentication and data storage!

⭐ WEEK 2 SUCCESSFULLY COMPLETED! ⭐"
Step 4: Push to GitHub
powershell
# Push to GitHub
git push origin main
Step 5: Now Let Me Explain Everything Step by Step
📚 WHAT WE JUST DID:
Created a FUN README - Not boring AI stuff! It's:

Easy to read with emojis 🎯

Shows our progress week by week

Explains how to run the project

Lists what we built

Has troubleshooting tips

Shows database structure

Committed Everything - Made a clear commit that shows:

All pages we created

Database tables we designed

Features we implemented

Technical details

What's next

🔍 WHERE TO CHECK THINGS:
1. Check Database Contents:
powershell
# Option 1: Use phpMyAdmin (Web Interface)
# Open: http://localhost/phpmyadmin
# Username: root
# Password: (leave empty)
# Click "student_portal" database
# Click "Browse" next to any table

# Option 2: Create a test script
@'
const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "student_portal"
});

console.log("📊 Checking database contents...");

// List all tables
db.query("SHOW TABLES", (err, tables) => {
    if (err) {
        console.log("❌ Error:", err.message);
        return;
    }
    
    console.log("✅ Tables in student_portal:");
    tables.forEach(table => {
        const tableName = table[Object.keys(table)[0]];
        console.log(`   📋 ${tableName}`);
        
        // Show first few rows of each table
        db.query(`SELECT * FROM ${tableName} LIMIT 3`, (err, rows) => {
            if (!err && rows.length > 0) {
                console.log(`      Sample data:`, rows);
            }
        });
    });
    
    db.end();
});
'@ | Out-File -FilePath "check_db.js" -Encoding UTF8

node check_db.js
2. Check Who Created Accounts (Week 3 Preview):
Right now, accounts aren't saved yet (that's Week 3!). But you can see what WOULD be saved:

javascript
// When you submit the register form, check console:
console.log('Registration attempt:', { 
    first_name, last_name, email, 
    password: '***', 
    phone: phone || 'Not provided' 
});
In Week 3, this data will actually go into the students table!

3. See All Your Files:
powershell
# List everything in your project
tree /F
# OR
Get-ChildItem -Recurse | Format-Table Name, Length, LastWriteTime
🧠 WHAT'S HAPPENING UNDER THE HOOD:
1. Server Flow:
text
Browser Request → Express Server → Route Handler → Serve HTML → Browser
      ↓
http://localhost:3000/login → app.get('/login') → read login.html → Show page
2. Database Flow (Week 3 Preview):
text
Form Submit → Express POST Route → Validate Data → Insert to MySQL → Show Success
      ↓            ↓                    ↓              ↓                ↓
Register → app.post('/register') → Check inputs → INSERT students → "Welcome!"
3. File Structure Explained:
text
SSP/
├── 📁 public/           # Files browser can access directly
│   └── 📁 css/         # Stylesheets
├── 📁 views/           # HTML templates
├── 📁 database/        # All database stuff
│   ├── 📁 sql1/       # CREATE TABLE scripts
│   └── db_config.js   # How to connect to MySQL
├── server.js          # BRAIN of the app - handles everything!
├── package.json       # Recipe book (what Node.js needs)
└── README.md          # User manual
🎯 WHAT TO LOOK FOR IN WEEK 3:
Real Database Inserts - Accounts actually saved

Login Authentication - Check email/password in database

Sessions - Remember logged-in users

Welcome Messages - "Hello, Floyce" instead of generic

📊 CURRENT DATABASE STATUS:
✅ Created: student_portal database

✅ Tables Ready: 5 tables with proper structure

⏳ Data Empty: Waiting for Week 3 to insert real data

🔗 Connected: Node.js can talk to MySQL

🔧 TROUBLESHOOTING COMMON ISSUES:
powershell
# If something breaks, run these:

# 1. Check if server is running
netstat -ano | findstr :3000

# 2. Check if MySQL is running
netstat -ano | findstr :3306

# 3. Check file permissions
Get-ChildItem views\*.html | Format-Table Name, @{Name="Size";Expression={$_.Length}}, LastWriteTime

# 4. Clear everything and restart
taskkill /f /im node.exe 2>nul
npm start