-- PostgreSQL Production Schema for SUSPLY
-- Compatible with PostgreSQL 14+ and Supabase

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    college VARCHAR(255) NOT NULL,
    major VARCHAR(255) NOT NULL,
    graduation_year VARCHAR(20) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    avatar TEXT,
    student_id VARCHAR(64) NOT NULL,
    items_listed_count INT NOT NULL DEFAULT 0,
    exchanges_completed INT NOT NULL DEFAULT 0,
    money_saved NUMERIC(12, 2) NOT NULL DEFAULT 0,
    eco_points INT NOT NULL DEFAULT 0,
    trust_score NUMERIC(3, 2) NOT NULL DEFAULT 5.00,
    joined_date VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS items (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    condition VARCHAR(32) NOT NULL CHECK (condition IN ('New', 'Like New', 'Good', 'Fair')),
    listing_type VARCHAR(20) NOT NULL CHECK (listing_type IN ('Donate', 'Exchange', 'Resale')),
    price NUMERIC(10, 2) DEFAULT 0,
    desired_exchange_for TEXT,
    images_json TEXT NOT NULL DEFAULT '[]',
    owner_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    pickup_location VARCHAR(255) NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'AVAILABLE'
        CHECK (status IN ('AVAILABLE', 'REQUESTED', 'ACCEPTED', 'HANDED OVER')),
    saved_count INT NOT NULL DEFAULT 0,
    co2_saved_kg NUMERIC(8, 2) NOT NULL DEFAULT 5.00,
    waste_diverted_kg NUMERIC(8, 2) NOT NULL DEFAULT 0.50,
    money_saved_estimate NUMERIC(10, 2) NOT NULL DEFAULT 30.00,
    is_reported BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange_requests (
    id VARCHAR(64) PRIMARY KEY,
    item_id VARCHAR(64) NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    requester_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    owner_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(32) NOT NULL DEFAULT 'REQUESTED'
        CHECK (status IN ('REQUESTED', 'ACCEPTED', 'REJECTED', 'HANDED OVER', 'CANCELLED')),
    message TEXT NOT NULL,
    preferred_pickup_slot VARCHAR(255) NOT NULL,
    pickup_location VARCHAR(255) NOT NULL,
    handover_pin VARCHAR(4) NOT NULL,
    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saved_items (
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id VARCHAR(64) NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, item_id)
);

CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    related_request_id VARCHAR(64),
    related_item_id VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reported_listings (
    id VARCHAR(64) PRIMARY KEY,
    item_id VARCHAR(64) NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    item_title VARCHAR(255) NOT NULL,
    reporter_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reporter_name VARCHAR(255) NOT NULL,
    reason VARCHAR(100) NOT NULL,
    details TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'DISMISSED', 'REMOVED')),
    reported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sustainability_metrics (
    id INT PRIMARY KEY DEFAULT 1,
    total_items_reused INT NOT NULL DEFAULT 842,
    co2_saved_kg NUMERIC(12, 2) NOT NULL DEFAULT 3840.00,
    waste_diverted_kg NUMERIC(12, 2) NOT NULL DEFAULT 1210.00,
    total_money_saved_usd NUMERIC(12, 2) NOT NULL DEFAULT 41920.00,
    active_students INT NOT NULL DEFAULT 1680,
    sdg12_pledges_count INT NOT NULL DEFAULT 924,
    is_sample_data BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
CREATE INDEX IF NOT EXISTS idx_items_status ON items(status);
CREATE INDEX IF NOT EXISTS idx_requests_owner ON exchange_requests(owner_id);
CREATE INDEX IF NOT EXISTS idx_requests_requester ON exchange_requests(requester_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
