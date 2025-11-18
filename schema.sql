-- Lekana Waitlist Table Schema
-- PostgreSQL / Neon Database
-- 
-- This table stores all individual form fields from the waitlist submission
-- Each field from the frontend is mapped to its own column for easy querying

-- Drop existing table if migrating (CAUTION: This deletes all data)
-- DROP TABLE IF EXISTS waitlist;

CREATE TABLE IF NOT EXISTS waitlist (
  id SERIAL PRIMARY KEY,
  name TEXT,
  company TEXT,
  email TEXT NOT NULL,
  contact TEXT,
  role TEXT,
  industry TEXT,
  volume TEXT,
  workflows TEXT,
  agree BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_industry ON waitlist(industry) WHERE industry IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_waitlist_company ON waitlist(company) WHERE company IS NOT NULL;

-- Optional: Add a unique constraint on email to prevent duplicates
-- ALTER TABLE waitlist ADD CONSTRAINT unique_email UNIQUE (email);

-- Field descriptions:
-- id: Auto-incrementing primary key
-- name: User's full name
-- company: Company name
-- email: Work email (required, validated)
-- contact: Phone or alternate contact
-- role: Job role/title
-- industry: Industry sector (dropdown: Finance, Healthcare, Manufacturing, Retail, Technology, Education, Government, Other)
-- volume: Monthly document volume (dropdown: <100, 100-500, 500-2000, 2000-10000, >10000)
-- workflows: Free-text description of documents/workflows to automate
-- agree: Consent checkbox (required on frontend)
-- created_at: Timestamp of submission
