New-Item -Path "db_check.js" -Value @"
const mysql = require('mysql2');

console.log('🔍 Checking database existence...');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'student_portal'  // Try to connect to this database
});

connection.connect((err) => {
    if (err) {
        console.log('❌ Cannot connect to "student_portal" database:', err.message);
        console.log('💡 The database does NOT exist yet.');
        console.log('\n📋 To create it:');
        console.log('   1. Open http://localhost/phpmyadmin');
        console.log('   2. Click "New" on left sidebar');
        console.log('   3. Enter database name: student_portal');
        console.log('   4. Click "Create"');
    } else {
        console.log('✅ Database "student_portal" exists and is accessible');
        connection.end();
    }
});
"@ -Encoding UTF8 -NoNewline -Force -Path "db_check.js
) -Force    
