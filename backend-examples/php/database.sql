-- ========================================
-- SUMU AL NUBALA Database Schema
-- ========================================
-- Run this SQL to create the required tables

CREATE DATABASE IF NOT EXISTS sumo_website CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sumo_website;

-- ==========================================
-- PROJECTS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(50) PRIMARY KEY,
    icon VARCHAR(50) DEFAULT 'water_drop',
    title_ar VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    badge_ar VARCHAR(255),
    badge_en VARCHAR(255),
    description_ar TEXT,
    description_en TEXT,
    features_ar JSON,
    features_en JSON,
    images JSON,
    status ENUM('completed', 'in_progress', 'planned') DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- SERVICES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    icon VARCHAR(50) DEFAULT 'build',
    title_ar VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- COMPANY INFO TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS company (
    id INT PRIMARY KEY DEFAULT 1,
    name_ar VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    slogan_ar VARCHAR(255),
    slogan_en VARCHAR(255),
    tagline_ar VARCHAR(255),
    tagline_en VARCHAR(255),
    badge_ar VARCHAR(255),
    badge_en VARCHAR(255),
    logo VARCHAR(500),
    phone VARCHAR(50),
    email VARCHAR(100),
    location_ar VARCHAR(255),
    location_en VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- CONTACTS/MESSAGES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- STATISTICS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    number_ar VARCHAR(50) NOT NULL,
    number_en VARCHAR(50) NOT NULL,
    label_ar VARCHAR(255) NOT NULL,
    label_en VARCHAR(255) NOT NULL
);

-- ==========================================
-- PLANNED PROJECTS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS planned_projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title_ar VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    percentage INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- INSERT DEFAULT DATA
-- ==========================================

-- Default company info
INSERT INTO company (name_ar, name_en, slogan_ar, slogan_en, tagline_ar, tagline_en, badge_ar, badge_en, phone, email, location_ar, location_en)
VALUES (
    'سمو النبلاء',
    'Sumu Al Nubala',
    'للمقاولات العامة المحدودة',
    'For General Contracting Ltd.',
    'نبني أحلامكم بأيدٍ عراقية',
    'Building your dreams with Iraqi hands',
    'شركة مقاولات عراقية رائدة',
    'Leading Iraqi Construction Company',
    '+964 XXX XXX XXXX',
    'info@sumunubala.com',
    'العراق - النجف الأشرف',
    'Iraq - Najaf'
);

-- Default stats
INSERT INTO stats (number_ar, number_en, label_ar, label_en) VALUES
('١٥+', '15+', 'سنوات خبرة', 'Years Experience'),
('٥٠+', '50+', 'مشروع منجز', 'Projects Done'),
('١٠٠+', '100+', 'عميل راضي', 'Happy Clients'),
('٢٠٠+', '200+', 'موظف متخصص', 'Employees');



