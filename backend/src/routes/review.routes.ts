// import express from 'express';
// import { reviewController } from '../controllers/review.controller';
// import { protect } from '../middleware/auth.middleware';
// import { validate } from '../middleware/validation.middleware';
// import {
//   reviewCreateSchema,
//   reviewUpdateSchema,
//   reviewQuerySchema,
// } from '../schemas/review.schema';

// const router = express.Router();

// // Public routes
// router.get(
//   '/properties/:propertyId',
//   validate(reviewQuerySchema),
//   reviewController.getAllReviews
// );

// // Protected routes
// router.use(protect);
// router.post(
//   '/properties/:propertyId',
//   validate(reviewCreateSchema),
//   reviewController.createReview
// );
// router.patch('/:id', validate(reviewUpdateSchema), reviewController.updateReview);
// router.delete('/:id', reviewController.deleteReview);

// export default router; 