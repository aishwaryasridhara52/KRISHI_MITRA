USE krishi_mitra;

-- 1. FRESH RESET
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS users, crops, equipment, market_listings, schemes, forum_posts, forum_replies;
SET FOREIGN_KEY_CHECKS = 1;

-- 2. USERS TABLE (With Built-in Identifier Security Rules)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL 
        CHECK (email LIKE '%@gmail.com' AND email REGEXP '[A-Z]' AND email REGEXP '[0-9]'),
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('farmer', 'expert') DEFAULT 'farmer',
    phone VARCHAR(20),
    location VARCHAR(150),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. CROPS TABLE
CREATE TABLE crops (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    hindi_name VARCHAR(100),
    category VARCHAR(50),
    min_price FLOAT,
    max_price FLOAT,
    modal_price FLOAT,
    unit VARCHAR(20) DEFAULT 'Quintal',
    market VARCHAR(150),
    state VARCHAR(100)
);

-- 4. INSERT COMPLIANT SEED DATA
-- Email follows the Rule: 1 Caps, 1 Number, @gmail.com
-- Password follows the Rule: Farmer@123!
INSERT INTO users (name, email, password_hash, role, location) VALUES 
('Aishwarya', 'Aishwarya1@gmail.com', 'farmer@123', 'farmer', 'Pune, Maharashtra');

INSERT INTO crops (name, hindi_name, category, min_price, max_price, modal_price, market, state) VALUES 
('Wheat', 'Gehu', 'Cereals', 2100, 2400, 2275, 'Azadpur Mandi', 'Delhi'),
('Rice', 'Chawal', 'Cereals', 3500, 4200, 3850, 'Karnal Mandi', 'Haryana');
