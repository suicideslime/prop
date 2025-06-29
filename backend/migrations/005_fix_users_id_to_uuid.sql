-- Enable pgcrypto extension for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Remove default, convert id to UUID, then add new default
table users;
ALTER TABLE users ALTER COLUMN id DROP DEFAULT;
ALTER TABLE users ALTER COLUMN id TYPE UUID USING (gen_random_uuid());
ALTER TABLE users ALTER COLUMN id SET DEFAULT gen_random_uuid(); 