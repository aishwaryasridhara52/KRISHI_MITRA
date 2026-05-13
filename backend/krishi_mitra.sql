-- ============================================================
--  Krishi Mitra — Full Database Setup Script
--  Safe to re-run multiple times (fully idempotent)
--  MySQL 8.0+
-- ============================================================

-- ------------------------------------------------------------
-- 1. DATABASE
-- ------------------------------------------------------------
CREATE DATABASE IF NOT EXISTS krishi_mitra
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE krishi_mitra;

-- ------------------------------------------------------------
-- 2. TABLES
-- ------------------------------------------------------------

-- 2.1 users
CREATE TABLE IF NOT EXISTS users (
    id            INT           NOT NULL AUTO_INCREMENT,
    name          VARCHAR(120)  NOT NULL,
    email         VARCHAR(120)  NOT NULL,
    password_hash VARCHAR(255)  NOT NULL,
    role          ENUM('farmer','expert') NOT NULL DEFAULT 'farmer',
    phone         VARCHAR(20),
    location      VARCHAR(150),
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.2 crops
CREATE TABLE IF NOT EXISTS crops (
    id                INT           NOT NULL AUTO_INCREMENT,
    name              VARCHAR(100)  NOT NULL,
    variety           VARCHAR(100),
    price_per_quintal DECIMAL(10,2) NOT NULL,
    market_name       VARCHAR(150),
    state             VARCHAR(100),
    district          VARCHAR(100),
    min_price         DECIMAL(10,2),
    max_price         DECIMAL(10,2),
    date_recorded     DATE          NOT NULL DEFAULT (CURDATE()),
    updated_at        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_crops_name_variety (name, variety),
    INDEX idx_crops_name  (name),
    INDEX idx_crops_state (state)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.3 equipment
CREATE TABLE IF NOT EXISTS equipment (
    id           INT           NOT NULL AUTO_INCREMENT,
    title        VARCHAR(200)  NOT NULL,
    description  TEXT,
    category     VARCHAR(100),
    price        DECIMAL(12,2) NOT NULL,
    listing_type ENUM('sale','rent')              NOT NULL DEFAULT 'sale',
    `condition`  ENUM('new','used','refurbished') NOT NULL DEFAULT 'used',
    location     VARCHAR(150),
    image_url    VARCHAR(500),
    is_available TINYINT(1)    NOT NULL DEFAULT 1,
    seller_id    INT           NOT NULL,
    created_at   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_equip_title_seller (title, seller_id),
    INDEX idx_equip_category (category),
    INDEX idx_equip_seller   (seller_id),
    CONSTRAINT fk_equip_seller FOREIGN KEY (seller_id)
        REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.4 schemes
CREATE TABLE IF NOT EXISTS schemes (
    id              INT           NOT NULL AUTO_INCREMENT,
    name            VARCHAR(200)  NOT NULL,
    description     TEXT,
    ministry        VARCHAR(200),
    benefit_amount  VARCHAR(100),
    eligibility     TEXT,
    application_url VARCHAR(500),
    deadline        DATE,
    category        VARCHAR(100),
    is_active       TINYINT(1)    NOT NULL DEFAULT 1,
    created_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_schemes_name (name),
    INDEX idx_schemes_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. CLEANUP DUPLICATES (safe — only removes extras if any exist)
--    Temporarily disables safe-update mode to allow key-less DELETEs.
-- ------------------------------------------------------------

SET SQL_SAFE_UPDATES = 0;

-- Remove duplicate crops (keep lowest id per name+variety)
DELETE c1 FROM crops c1
INNER JOIN crops c2
    ON c1.name = c2.name
   AND c1.variety = c2.variety
   AND c1.id > c2.id;

-- Remove duplicate schemes (keep lowest id per name)
DELETE s1 FROM schemes s1
INNER JOIN schemes s2
    ON s1.name = s2.name
   AND s1.id > s2.id;

-- Remove duplicate equipment (keep lowest id per title+seller_id)
DELETE e1 FROM equipment e1
INNER JOIN equipment e2
    ON e1.title = e2.title
   AND e1.seller_id = e2.seller_id
   AND e1.id > e2.id;

SET SQL_SAFE_UPDATES = 1;

-- ------------------------------------------------------------
-- 4. SEED DATA  (INSERT IGNORE = safe on re-run)
-- ------------------------------------------------------------

-- 4.1 users  (password: farmer@123)
INSERT INTO users (name, email, password_hash, role, phone, location) VALUES
    ('Aishwarya',       'aishwaryasridhar296@gmail.com', '$2b$12$MIaz5YQZbK3IYtc39LBmgem/lzx07b4dBefMEkCANUgwtPfoVk8BK', 'farmer', '9876543210', 'Pune, Maharashtra'),
    ('Dr. Priya Sharma','priya@example.com',             '$2b$12$MIaz5YQZbK3IYtc39LBmgem/lzx07b4dBefMEkCANUgwtPfoVk8BK', 'expert', '9123456789', 'Nagpur, Maharashtra')
AS new_row
ON DUPLICATE KEY UPDATE
    name          = new_row.name,
    phone         = new_row.phone,
    location      = new_row.location,
    password_hash = new_row.password_hash;

-- 4.2 crops
INSERT IGNORE INTO crops (name, variety, price_per_quintal, market_name, state, district, min_price, max_price, date_recorded) VALUES
    ('Wheat',     'HD-2967',      2275.00, 'Azadpur Mandi',   'Delhi',          'New Delhi',  2200.00,  2350.00, CURDATE()),
    ('Rice',      'Basmati-1121', 3800.00, 'Karnal Mandi',    'Haryana',        'Karnal',     3600.00,  4000.00, CURDATE()),
    ('Maize',     'Hybrid',       1850.00, 'Gulbarga Mandi',  'Karnataka',      'Kalaburagi', 1750.00,  1950.00, CURDATE()),
    ('Soybean',   'JS-335',       4200.00, 'Indore Mandi',    'Madhya Pradesh', 'Indore',     4000.00,  4400.00, CURDATE()),
    ('Cotton',    'Bt Cotton',    6500.00, 'Akola Mandi',     'Maharashtra',    'Akola',      6200.00,  6800.00, CURDATE()),
    ('Tomato',    'Hybrid',       1200.00, 'Kolar Mandi',     'Karnataka',      'Kolar',      1000.00,  1500.00, CURDATE()),
    ('Onion',     'Nasik Red',    1800.00, 'Lasalgaon Mandi', 'Maharashtra',    'Nashik',     1500.00,  2100.00, CURDATE()),
    ('Potato',    'Kufri Jyoti',   900.00, 'Agra Mandi',      'Uttar Pradesh',  'Agra',        800.00,  1000.00, CURDATE()),
    ('Sugarcane', 'Co-0238',       350.00, 'Kolhapur Mandi',  'Maharashtra',    'Kolhapur',    320.00,   380.00, CURDATE()),
    ('Groundnut', 'TMV-2',        5500.00, 'Junagadh Mandi',  'Gujarat',        'Junagadh',   5200.00,  5800.00, CURDATE()),
    ('Mustard',   'Pusa Bold',    5100.00, 'Alwar Mandi',     'Rajasthan',      'Alwar',      4900.00,  5300.00, CURDATE()),
    ('Turmeric',  'Erode',       12000.00, 'Erode Mandi',     'Tamil Nadu',     'Erode',     11000.00, 13000.00, CURDATE());

-- 4.3 equipment
INSERT IGNORE INTO equipment (title, description, category, price, listing_type, `condition`, location, seller_id) VALUES
    ('Mahindra 575 DI Tractor',      '2020 model, 47 HP, well maintained, all documents clear',    'tractor',   450000.00, 'sale', 'used',        'Pune, Maharashtra',       1),
    ('Drip Irrigation Kit (1 Acre)', 'Complete kit with HDPE pipes, emitters, filter and fittings','irrigation',  18000.00, 'sale', 'new',         'Nashik, Maharashtra',     1),
    ('Power Weeder (Petrol)',         'Barely used, 2 HP petrol engine, 2 attachments included',    'tools',       12000.00, 'sale', 'used',        'Kolhapur, Maharashtra',   1),
    ('Rotavator 48 blades',           'Compatible with 35-55 HP tractors, good condition',          'tractor',      2500.00, 'rent', 'refurbished', 'Solapur, Maharashtra',    1),
    ('Battery Sprayer 16L',           'Backpack battery sprayer, 2 batteries, fast charge',         'tools',        3500.00, 'sale', 'new',         'Aurangabad, Maharashtra', 1),
    ('Mini Rice Transplanter',        '4-row walk-behind, 2022 model, 3 acres used only',           'harvesting',  85000.00, 'sale', 'used',        'Karnal, Haryana',         1),
    ('Solar Water Pump 3HP',          'DC solar pump, 500W panel included, 50m head',               'irrigation',  42000.00, 'sale', 'new',         'Jaipur, Rajasthan',       1);

-- 4.4 schemes
INSERT IGNORE INTO schemes (name, description, ministry, benefit_amount, eligibility, application_url, category) VALUES
    (
        'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
        'Direct income support of Rs 6,000 per year to small and marginal farmer families in three equal instalments.',
        'Ministry of Agriculture & Farmers Welfare',
        'Rs 6,000/year (3 instalments of Rs 2,000)',
        'Small and marginal farmers with combined landholding up to 2 hectares. Excludes institutional landholders, constitutional post holders, income tax payers.',
        'https://pmkisan.gov.in',
        'subsidy'
    ),
    (
        'PM Fasal Bima Yojana (PMFBY)',
        'Comprehensive crop insurance scheme providing financial support to farmers suffering crop loss or damage due to unforeseen events.',
        'Ministry of Agriculture & Farmers Welfare',
        'Up to Rs 2 lakh insurance coverage. Premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial crops.',
        'All farmers growing notified crops in notified areas. Compulsory for loanee farmers, voluntary for others.',
        'https://pmfby.gov.in',
        'insurance'
    ),
    (
        'Kisan Credit Card (KCC)',
        'Provides farmers with affordable and timely credit for agricultural and allied activities needs.',
        'Ministry of Finance / NABARD',
        'Credit up to Rs 3 lakh at 4% p.a. (after interest subvention of 3%)',
        'All farmers — individual/joint borrowers, tenant farmers, oral lessees, share croppers, SHGs and JLGs.',
        'https://www.nabard.org/content1.aspx?id=572',
        'loan'
    ),
    (
        'Soil Health Card Scheme',
        'Issues Soil Health Cards carrying crop-wise recommendations of nutrients and fertilisers to farmers.',
        'Ministry of Agriculture & Farmers Welfare',
        'Free soil testing every 2 years + personalised fertiliser advisory',
        'All farmers across India are eligible. Apply at nearest Krishi Vigyan Kendra.',
        'https://soilhealth.dac.gov.in',
        'advisory'
    ),
    (
        'PM Krishi Sinchai Yojana (PMKSY)',
        'End-to-end irrigation solutions including Har Khet Ko Paani (water to every field) and More Crop Per Drop.',
        'Ministry of Jal Shakti',
        '55% subsidy on drip/sprinkler irrigation for small farmers; 45% for others.',
        'Farmers with own land or lease land for at least 7 years. Preference to SC/ST and small marginal farmers.',
        'https://pmksy.gov.in',
        'subsidy'
    ),
    (
        'National Agriculture Market (eNAM)',
        'Pan-India electronic trading portal connecting APMCs to create unified national market for agricultural commodities.',
        'Ministry of Agriculture & Farmers Welfare',
        'Better price discovery, transparent auction, direct bank payment within 24 hours.',
        'Any farmer registered with their local APMC mandi. Free registration.',
        'https://enam.gov.in',
        'market'
    ),
    (
        'NABARD Agricultural Loan Scheme',
        'Refinance support to banks for agricultural term loans covering land development, farm mechanisation and allied activities.',
        'NABARD',
        'Loans from Rs 50,000 to Rs 25 lakh at concessional rates (7-9% p.a.)',
        'Individual farmers, FPOs, and cooperatives with valid land records and KYC documents.',
        'https://www.nabard.org',
        'loan'
    );

-- ------------------------------------------------------------
-- 5. VERIFY  (optional — run these SELECT queries to confirm)
-- ------------------------------------------------------------
-- SELECT COUNT(*) AS user_count     FROM users;      -- expect: 2
-- SELECT COUNT(*) AS crop_count     FROM crops;      -- expect: 12
-- SELECT COUNT(*) AS equip_count    FROM equipment;  -- expect: 7
-- SELECT COUNT(*) AS schemes_count  FROM schemes;    -- expect: 7
