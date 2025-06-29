-- Update users table to include new fields
ALTER TABLE users
ADD COLUMN IF NOT EXISTS first_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS last_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20);

-- Migrate existing data
UPDATE users
SET first_name = name,
    last_name = '';

-- Make new fields required
ALTER TABLE users
ALTER COLUMN first_name SET NOT NULL,
ALTER COLUMN last_name SET NOT NULL,
ALTER COLUMN phone_number SET NOT NULL;

-- Drop the old name column
ALTER TABLE users
DROP COLUMN name; 