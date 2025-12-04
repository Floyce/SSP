-- ============================================
-- Insert Sample Data
-- ============================================

-- Insert sample students (passwords are hashed versions of 'password123')
INSERT INTO students (first_name, last_name, email, password, phone) VALUES
('John', 'Doe', 'john.doe@student.edu', '$2b$10$YourHashedPassword1', '+1234567890'),
('Jane', 'Smith', 'jane.smith@student.edu', '$2b$10$YourHashedPassword2', '+1234567891'),
('Bob', 'Johnson', 'bob.johnson@student.edu', '$2b$10$YourHashedPassword3', '+1234567892'),
('Alice', 'Williams', 'alice.williams@student.edu', '$2b$10$YourHashedPassword4', '+1234567893'),
('Charlie', 'Brown', 'charlie.brown@student.edu', '$2b$10$YourHashedPassword5', '+1234567894');

-- Insert sample courses
INSERT INTO courses (course_code, course_name, description, credits, instructor, max_capacity, schedule, room) VALUES
('CIT417', 'Advanced Web Development', 'Comprehensive web development covering frontend and backend technologies', 3, 'Dr. Sarah Johnson', 35, 'Mon/Wed 10:00-11:30 AM', 'Room 101'),
('CIT415', 'Database Systems', 'Database design, SQL, and administration', 3, 'Prof. Michael Chen', 30, 'Tue/Thu 2:00-3:30 PM', 'Room 205'),
('CIT419', 'Software Engineering', 'Software development lifecycle and methodologies', 3, 'Dr. Emily Williams', 40, 'Mon/Wed/Fri 9:00-10:00 AM', 'Room 302'),
('MAT201', 'Calculus I', 'Introduction to differential and integral calculus', 4, 'Prof. Robert Davis', 45, 'Tue/Thu 11:00-12:30 PM', 'Room 110'),
('ENG101', 'English Composition', 'Academic writing and communication skills', 3, 'Dr. Lisa Thompson', 35, 'Mon/Wed 1:00-2:30 PM', 'Room 201');

-- Insert sample enrollments
INSERT INTO enrollments (student_id, course_id, status) VALUES
(1, 1, 'approved'),
(1, 2, 'approved'),
(2, 1, 'approved'),
(2, 3, 'pending'),
(3, 4, 'approved'),
(3, 5, 'approved'),
(4, 2, 'approved'),
(5, 3, 'approved');

-- Insert sample feedback
INSERT INTO feedback (student_id, course_id, rating, comments, is_anonymous) VALUES
(1, 1, 5, 'Excellent course! The instructor was very knowledgeable and the projects were practical.', FALSE),
(2, 1, 4, 'Good course material, but the assignments were challenging. Learned a lot!', FALSE),
(3, 4, 3, 'The course content was good, but more examples would be helpful.', TRUE),
(4, 2, 5, 'Best database course I have taken. Highly recommended!', FALSE);

-- Insert admin accounts (password for admin: admin123, for superadmin: super123)
INSERT INTO admins (username, password, email, full_name, role) VALUES
('admin', '$2b$10$YourHashedAdminPassword1', 'admin@ssp.edu', 'System Administrator', 'admin'),
('superadmin', '$2b$10$YourHashedSuperPassword1', 'superadmin@ssp.edu', 'Super Administrator', 'super_admin');
-- ============================================
-- End of Sample Data Insertion
-- ============================================
-- ============================================
-- End of Sample Data Insertion
-- ============================================