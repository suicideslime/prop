// import { Router } from 'express';
// import { body } from 'express-validator';
// import { register, login, getProfile } from '../controllers/auth.controller';
// import { validateRequest } from '../middleware/validateRequest';
// import { authenticate } from '../middleware/auth';
// import { AuthService } from '../services/auth.service';
// import { AuthController } from '../controllers/auth.controller';
// import { validate } from '../middleware/validation.middleware';
// import { registerSchema, loginSchema, refreshTokenSchema } from '../schemas/auth.schema';
// import { protect } from '../middleware/auth.middleware';
// import { authRateLimiter } from '../middleware/rateLimit.middleware';
// // import { getPool } from '../config/database';

// const router = Router();
// const authService = new AuthService(getPool());
// const authController = new AuthController(authService);

// // Public routes
// router.post(
//   '/register',
//   [
//     body('email').isEmail().withMessage('Please enter a valid email'),
//     body('password')
//       .isLength({ min: 6 })
//       .withMessage('Password must be at least 6 characters long'),
//     body('name').notEmpty().withMessage('Name is required'),
//   ],
//   validateRequest,
//   register
// );

// router.post(
//   '/login',
//   [
//     body('email').isEmail().withMessage('Please enter a valid email'),
//     body('password').notEmpty().withMessage('Password is required'),
//   ],
//   validateRequest,
//   login
// );

// router.post(
//   '/refresh-token',
//   validate(refreshTokenSchema),
//   authController.refreshToken
// );

// // Protected routes
// router.get('/me', protect, getProfile);

// export default router; 