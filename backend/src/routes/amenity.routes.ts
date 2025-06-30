// import { Router } from 'express';
// import { body } from 'express-validator';
// import {
//   createAmenity,
//   getAmenities,
//   getAmenity,
//   updateAmenity,
//   deleteAmenity,
// } from '../controllers/amenity.controller';
// import { validateRequest } from '../middleware/validateRequest';
// import { authenticate } from '../middleware/auth';

// const router = Router();

// // Create amenity (admin only)
// router.post(
//   '/',
//   authenticate,
//   [
//     body('name').notEmpty().withMessage('Name is required'),
//     body('icon').notEmpty().withMessage('Icon is required'),
//   ],
//   validateRequest,
//   createAmenity
// );

// // Get all amenities
// router.get('/', getAmenities);

// // Get single amenity
// router.get('/:id', getAmenity);

// // Update amenity (admin only)
// router.patch(
//   '/:id',
//   authenticate,
//   [
//     body('name').optional().notEmpty().withMessage('Name cannot be empty'),
//     body('icon').optional().notEmpty().withMessage('Icon cannot be empty'),
//   ],
//   validateRequest,
//   updateAmenity
// );

// // Delete amenity (admin only)
// router.delete('/:id', authenticate, deleteAmenity);

// export default router; 