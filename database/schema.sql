-- NoQ Culinary Workbench Database Schema
-- Optimized for MariaDB (XAMPP)

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS noq_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE noq_db;

-- 2. Create Users Table (Handles both Signup and Login)
-- Authentication uses email and password from this table.
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Create Orders Table
-- Tracks high-level order information.
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_orders
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Create Order Items Table (Normalization)
-- Tracks specific food items related to each order.
CREATE TABLE order_items (
    item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    food_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_order_items
        FOREIGN KEY (order_id) REFERENCES orders(order_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Create Order History Table
-- Denormalized snapshot for tracking and historical record keeping.
CREATE TABLE order_history (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    order_id INT NOT NULL,
    total_amount DECIMAL(10,2),
    status VARCHAR(50),
    created_at TIMESTAMP,
    CONSTRAINT fk_user_history
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_order_history
        FOREIGN KEY (order_id) REFERENCES orders(order_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Performance Optimization: Indexing
-- Faster lookups for common search queries.
ALTER TABLE users ADD INDEX idx_user_email (email);
ALTER TABLE orders ADD INDEX idx_orders_user_unit (user_id);
ALTER TABLE order_history ADD INDEX idx_history_user_unit (user_id);
