-- =========================================================
-- STUDENT CLUB MANAGEMENT & RECOMMENDATION SYSTEM
-- Database Schema Definition (MySQL 8.0+)
-- =========================================================

CREATE DATABASE IF NOT EXISTS student_club_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE student_club_db;

-- Clean drop existing tables in reverse dependency order for fresh setup
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS memberships;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS club_contacts;
DROP TABLE IF EXISTS club_achievements;
DROP TABLE IF EXISTS club_interests;
DROP TABLE IF EXISTS user_interests;
DROP TABLE IF EXISTS clubs;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. USERS TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'faculty', 'admin') DEFAULT 'student',
    full_name VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. USER INTERESTS TABLE (Many-to-Many between Users and Interests)
CREATE TABLE user_interests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    interest VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_interest (user_id, interest)
) ENGINE=InnoDB;

-- 3. CLUBS TABLE
CREATE TABLE clubs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    club_name VARCHAR(100) NOT NULL UNIQUE,
    category ENUM('Technical', 'Cultural') NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_category (category)
) ENGINE=InnoDB;

-- 4. CLUB INTERESTS TABLE (Maps clubs to domain tags/interests)
CREATE TABLE club_interests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    club_name VARCHAR(100) NOT NULL,
    interest VARCHAR(100) NOT NULL,
    INDEX idx_club_name (club_name),
    INDEX idx_interest (interest)
) ENGINE=InnoDB;

-- 5. CLUB ACHIEVEMENTS TABLE
CREATE TABLE club_achievements (
    id INT PRIMARY KEY,
    achievement_text TEXT NOT NULL,
    FOREIGN KEY (id) REFERENCES clubs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. CLUB CONTACTS TABLE (Faculty advisors / student leads)
CREATE TABLE club_contacts (
    id INT PRIMARY KEY,
    head_name VARCHAR(100) DEFAULT 'Student Coordinator',
    email VARCHAR(100) DEFAULT 'club@rvce.edu.in',
    phone VARCHAR(30) DEFAULT '+91 9876543210',
    FOREIGN KEY (id) REFERENCES clubs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. EVENTS TABLE
CREATE TABLE events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    club_id INT NOT NULL,
    event_name VARCHAR(150) NOT NULL,
    event_date DATE NOT NULL,
    venue VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
    INDEX idx_event_date (event_date)
) ENGINE=InnoDB;

-- 8. MEMBERSHIPS TABLE (Student applications & active enrollments)
CREATE TABLE memberships (
    membership_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    club_id INT NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    status ENUM('Pending', 'Active', 'Rejected') DEFAULT 'Pending',
    joined_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
    INDEX idx_membership_lookup (username, club_id),
    INDEX idx_club_status (club_id, status)
) ENGINE=InnoDB;
