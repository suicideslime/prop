import express from 'express';

const router = express.Router();

// Middleware to verify JWT
const authenticate = (req, res, next) => {
  try {
    // Extract token
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }
    
    // Verify token
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'propitiousSecretKey');
    
    // Add user to request
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    console.error('Auth error:', err);
    res.status(401).json({ message: 'Token is not valid' });
  }
};

const profileRoutes = (pool) => {
  // Get user profile
  router.get('/', authenticate, async (req, res) => {
    try {
      const result = await pool.query(
        'SELECT * FROM profiles WHERE id = $1',
        [req.user.id]
      );
      
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Profile not found' });
      }
      
      res.json(result.rows[0]);
    } catch (err) {
      console.error('Error fetching profile:', err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  // Update user profile
  router.patch('/', authenticate, async (req, res) => {
    try {
      const { full_name, avatar_url, phone_number } = req.body;
      
      // Update profile
      const query = `
        UPDATE profiles
        SET full_name = COALESCE($1, full_name),
            avatar_url = COALESCE($2, avatar_url),
            phone_number = COALESCE($3, phone_number),
            updated_at = NOW()
        WHERE id = $4
        RETURNING *
      `;
      
      const result = await pool.query(
        query,
        [full_name, avatar_url, phone_number, req.user.id]
      );
      
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Profile not found' });
      }
      
      res.json(result.rows[0]);
    } catch (err) {
      console.error('Error updating profile:', err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  return router;
};

export default profileRoutes;
