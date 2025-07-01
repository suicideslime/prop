// import express from 'express';
// import {
//   getProfile,
//   updateProfile,
//   updatePassword,
//   getAllUsers,
// } from '../controllers/user.controller';
// import { protect, restrictTo } from '../middleware/auth.middleware';
// import { validate } from '../middleware/validation.middleware';
// import {
//   updateProfileSchema,
//   updatePasswordSchema,
//   userQuerySchema,
// } from '../schemas/user.schema';
// import { userController } from '../controllers/user.controller';

// const router = express.Router();

// // All routes are protected
// router.use(protect);

// // User profile routes
// router.get('/profile', getProfile);
// router.patch('/profile', validate(updateProfileSchema), updateProfile);
// router.patch('/password', validate(updatePasswordSchema), updatePassword);

// // Admin only routes
// router.get('/', restrictTo('admin'), validate(userQuerySchema), getAllUsers);

// router.post('/register', userController.register);
// router.post('/login', userController.login);
// router.put('/profile', userController.updateProfile);
// router.put('/change-password', userController.changePassword);

// export default router; 