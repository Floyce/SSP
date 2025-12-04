-- ============================================
-- Useful Database Views
-- ============================================

-- View: Student enrollment summary
CREATE OR REPLACE VIEW student_enrollment_summary AS
SELECT 
    s.student_id,
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    s.email,
    COUNT(e.enrollment_id) AS total_enrollments,
    SUM(CASE WHEN e.status = 'approved' THEN 1 ELSE 0 END) AS approved_courses,
    SUM(CASE WHEN e.status = 'pending' THEN 1 ELSE 0 END) AS pending_courses
FROM students s
LEFT JOIN enrollments e ON s.student_id = e.student_id
GROUP BY s.student_id, s.first_name, s.last_name, s.email;

-- View: Course statistics
CREATE OR REPLACE VIEW course_statistics AS
SELECT 
    c.course_id,
    c.course_code,
    c.course_name,
    c.instructor,
    c.current_enrollment,
    c.max_capacity,
    ROUND((c.current_enrollment * 100.0 / c.max_capacity), 2) AS enrollment_percentage,
    AVG(f.rating) AS average_rating,
    COUNT(f.feedback_id) AS total_feedback
FROM courses c
LEFT JOIN feedback f ON c.course_id = f.course_id
GROUP BY c.course_id, c.course_code, c.course_name, c.instructor, c.current_enrollment, c.max_capacity;

-- View: Pending enrollments for admin
CREATE OR REPLACE VIEW pending_enrollments_view AS
SELECT 
    e.enrollment_id,
    e.enrollment_date,
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    s.email AS student_email,
    c.course_code,
    c.course_name,
    c.instructor
FROM enrollments e
JOIN students s ON e.student_id = s.student_id
JOIN courses c ON e.course_id = c.course_id
WHERE e.status = 'pending'
ORDER BY e.enrollment_date DESC;
