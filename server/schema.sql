-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS attendance_system;
USE attendance_system;

-- Drop tables if they exist (in correct order due to foreign key constraints)
DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS classes;
DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;

-- Create users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'faculty', 'student') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create courses table
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    faculty_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (faculty_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create enrollments table (for students enrolled in courses)
CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (student_id, course_id)
);

-- Create classes table (for individual class sessions)
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    class_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- Create attendance table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class_id INT NOT NULL,
    student_id INT NOT NULL,
    status ENUM('present', 'absent') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (class_id, student_id)
);

-- Insert default admin user
-- Password is 'admin123' (hashed using bcrypt)
INSERT INTO users (full_name, email, password, role) 
VALUES (
    'System Admin',
    'admin@example.com',
    '$2a$10$EKGZCv8CmtPXR6E0kXJxpuuJBYSxvHKS9tGv4DWvNJq7TbtyHXQH2',
    'admin'
);

-- Sample data for testing (optional)
-- Add a faculty member
INSERT INTO users (full_name, email, password, role)
VALUES (
    'John Doe',
    'john.doe@example.com',
    '$2a$10$EKGZCv8CmtPXR6E0kXJxpuuJBYSxvHKS9tGv4DWvNJq7TbtyHXQH2',
    'faculty'
);

-- Add a student
INSERT INTO users (full_name, email, password, role)
VALUES (
    'Jane Smith',
    'jane.smith@example.com',
    '$2a$10$EKGZCv8CmtPXR6E0kXJxpuuJBYSxvHKS9tGv4DWvNJq7TbtyHXQH2',
    'student'
);

-- Add a sample course
INSERT INTO courses (course_name, course_code, faculty_id)
VALUES (
    'Introduction to Computer Science',
    'CS101',
    (SELECT id FROM users WHERE email = 'john.doe@example.com')
);

-- Enroll the student in the course
INSERT INTO enrollments (student_id, course_id)
VALUES (
    (SELECT id FROM users WHERE email = 'jane.smith@example.com'),
    (SELECT id FROM courses WHERE course_code = 'CS101')
);

-- Create a class session
INSERT INTO classes (course_id, class_date)
VALUES (
    (SELECT id FROM courses WHERE course_code = 'CS101'),
    CURDATE()
);

-- Mark attendance for the student
INSERT INTO attendance (class_id, student_id, status)
VALUES (
    1,
    (SELECT id FROM users WHERE email = 'jane.smith@example.com'),
    'present'
);