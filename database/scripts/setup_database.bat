#!/bin/bash
# Database setup script for SSP

echo "📊 Setting up Student Portal Database..."

# Check if MySQL is running
if ! systemctl is-active --quiet mysql; then
    echo "❌ MySQL is not running. Starting MySQL..."
    sudo systemctl start mysql
fi

# Run SQL scripts
echo "📁 Creating database and tables..."
mysql -u root -p < database/sql/01_create_database.sql
mysql -u root -p student_portal < database/sql/02_create_tables.sql
mysql -u root -p student_portal < database/sql/03_insert_sample_data.sql
mysql -u root -p student_portal < database/sql/04_create_views.sql

echo "✅ Database setup completed!"
echo "💡 Database: student_portal"
echo "💡 Tables: students, courses, enrollments, feedback, admins"
echo "💡 Sample data inserted: 5 students, 5 courses, 8 enrollments, 4 feedback"
echo "🔐 Admin accounts created: admin, superadmin

