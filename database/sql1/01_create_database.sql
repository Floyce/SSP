-- ============================================
-- CIT 417 SSP - Database Creation Script
-- Week 2: Database Schema Design
-- ============================================

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS student_portal;
USE student_portal;

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS admins;