import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/properties.js';
import profileRoutes from './routes/profiles.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5050;

// Database connection
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'propitious',
  password: process.env.DB_PASSWORD || 'postgres',
  port: process.env.DB_PORT || 5432,
});

// Middleware
app.use(cors());
app.use(express.json());

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err.stack);
  } else {
    console.log('Database connected:', res.rows[0]);
  }
});

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Propitious API' });
});

// Auth routes
app.use('/api/auth', authRoutes(pool));

// Property routes
app.use('/api/properties', propertyRoutes(pool));

// Profile routes
app.use('/api/profiles', profileRoutes(pool));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

export default app;
