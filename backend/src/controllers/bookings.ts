// import { Request, Response, NextFunction } from 'express';
// import { prisma } from '../server';
// import { AppError } from '../middleware/errorHandler';

// // Create a booking
// export const createBooking = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { propertyId, startDate, endDate, totalPrice } = req.body;
//     const userId = req.user!.id;

//     // Check for overlapping bookings
//     const overlapping = await prisma.booking.findFirst({
//       where: {
//         propertyId,
//         OR: [
//           {
//             startDate: { lte: new Date(endDate) },
//             endDate: { gte: new Date(startDate) }
//           }
//         ]
//       }
//     });
//     if (overlapping && ['PENDING', 'CONFIRMED'].includes((overlapping as any).status)) {
//       throw new AppError('Property is already booked for these dates', 400);
//     }

//     const booking = await prisma.booking.create({
//       data: {
//         propertyId,
//         userId,
//         startDate: new Date(startDate),
//         endDate: new Date(endDate),
//         totalPrice: Number(totalPrice),
//         status: 'PENDING'
//       } as any // Use unchecked create input
//     });
//     res.status(201).json({ status: 'success', data: { booking } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get all bookings (admin)
// export const getBookings = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const bookings = await prisma.booking.findMany({
//       include: { property: true, user: true }
//     });
//     res.status(200).json({ status: 'success', results: bookings.length, data: { bookings } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get bookings for current user
// export const getUserBookings = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const userId = req.user!.id;
//     const bookings = await prisma.booking.findMany({
//       where: { userId },
//       include: { property: true }
//     });
//     res.status(200).json({ status: 'success', results: bookings.length, data: { bookings } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get bookings for a property
// export const getPropertyBookings = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { propertyId } = req.params;
//     const bookings = await prisma.booking.findMany({
//       where: { propertyId },
//       include: { user: true }
//     });
//     res.status(200).json({ status: 'success', results: bookings.length, data: { bookings } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Update booking status (admin/owner)
// export const updateBookingStatus = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;
//     const booking = await prisma.booking.update({
//       where: { id },
//       data: { status } as any // Use unchecked update input
//     });
//     res.status(200).json({ status: 'success', data: { booking } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Cancel booking (user)
// export const cancelBooking = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { id } = req.params;
//     const userId = req.user!.id;
//     const booking = await prisma.booking.findUnique({ where: { id } });
//     if (!booking || booking.userId !== userId) throw new AppError('Not authorized', 403);
//     const cancelled = await prisma.booking.update({ where: { id }, data: { status: 'CANCELLED' } as any });
//     res.status(200).json({ status: 'success', data: { booking: cancelled } });
//   } catch (error) {
//     next(error);
//   }
// }; 