// import { Router } from 'express';
// import { body } from 'express-validator';
// import {
//   createBooking,
//   getBookings,
//   getBooking,
//   updateBooking,
//   deleteBooking,
// } from '../controllers/booking.controller';
// import { validateRequest } from '../middleware/validateRequest';
// import { authenticate } from '../middleware/auth';

// const router = Router();

// // Create booking
// router.post(
//   '/',
//   authenticate,
//   [
//     body('propertyId').notEmpty().withMessage('Property ID is required'),
//     body('startDate').isISO8601().withMessage('Start date must be a valid date'),
//     body('endDate').isISO8601().withMessage('End date must be a valid date'),
//     body('guests').isInt({ min: 1 }).withMessage('Number of guests must be at least 1'),
//   ],
//   validateRequest,
//   createBooking
// );

// // Get user's bookings
// router.get('/', authenticate, getBookings);

// // Get single booking
// router.get('/:id', authenticate, getBooking);

// // Update booking status
// router.patch(
//   '/:id',
//   authenticate,
//   [
//     body('status')
//       .isIn(['pending', 'confirmed', 'cancelled'])
//       .withMessage('Invalid booking status'),
//   ],
//   validateRequest,
//   updateBooking
// );

// // Cancel booking
// router.delete('/:id', authenticate, deleteBooking);

// export default router; 