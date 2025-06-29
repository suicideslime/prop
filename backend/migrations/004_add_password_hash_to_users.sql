ALTER TABLE users
ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255) DEFAULT 'default_hash';

UPDATE users SET password_hash = password WHERE password_hash = 'default_hash';

ALTER TABLE users ALTER COLUMN password_hash SET NOT NULL; 