import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();

const authRoutes = (pool) => {
  // Register a new user
  router.post('/register', async (req, res) => {
    try {
      console.log('Register request body:', req.body);
      const { email, password, full_name } = req.body;
      if (!email || !password || !full_name) {
        console.error('Missing required fields:', { email, password, full_name });
        return res.status(400).json({ message: 'Email, password, and full name are required.' });
      }
      
      // Check if user exists
      const userCheck = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );
      
      if (userCheck.rows.length > 0) {
        return res.status(409).json({ message: 'User already exists' });
      }
      
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      // Create user
      const newUser = await pool.query(
        'INSERT INTO users (email, password, created_at) VALUES ($1, $2, NOW()) RETURNING id, email, created_at',
        [email, hashedPassword]
      );
      
      // Create user profile
      await pool.query(
        'INSERT INTO profiles (id, full_name, created_at) VALUES ($1, $2, NOW())',
        [newUser.rows[0].id, full_name]
      );
      
      // Generate token
      const token = jwt.sign(
        { id: newUser.rows[0].id },
        process.env.JWT_SECRET || 'propitiousSecretKey',
        { expiresIn: '1d' }
      );
      
      res.status(201).json({
        token,
        user: {
          id: newUser.rows[0].id,
          email: newUser.rows[0].email,
          full_name
        }
      });
    } catch (err) {
      console.error('Registration error:', err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  // Login user
  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Check if user exists
      const userResult = await pool.query(
        'SELECT u.*, p.full_name FROM users u LEFT JOIN profiles p ON u.id = p.id WHERE u.email = $1',
        [email]
      );
      
      if (userResult.rows.length === 0) {
        return res.status(403).json({ message: 'Invalid credentials' });
      }
      
      const user = userResult.rows[0];
      
      // Validate password
      const isMatch = await bcrypt.compare(password, user.password);
      
      if (!isMatch) {
        return res.status(403).json({ message: 'Invalid credentials' });
      }
      
      // Generate token
      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET || 'propitiousSecretKey',
        { expiresIn: '1d' }
      );
      
      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          full_name: user.full_name
        }
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  // Get current user
  router.get('/me', async (req, res) => {
    try {
      // Extract token
      const token = req.header('Authorization')?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
      }
      
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'propitiousSecretKey');
      
      // Get user
      const userResult = await pool.query(
        'SELECT u.id, u.email, p.full_name, p.avatar_url FROM users u LEFT JOIN profiles p ON u.id = p.id WHERE u.id = $1',
        [decoded.id]
      );
      
      if (userResult.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      res.json(userResult.rows[0]);
    } catch (err) {
      console.error('Auth error:', err);
      res.status(401).json({ message: 'Token is not valid' });
    }
  });

  return router;
};

export default authRoutes;
