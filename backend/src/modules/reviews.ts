// import { Request, Response, NextFunction } from 'express';
// import { prisma } from '../server';
// import { AppError } from '../middleware/errorHandler';

// // Create a review
// export const createReview = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { propertyId, rating, comment, images } = req.body;
//     const userId = req.user!.id;

//     // Check if user has a confirmed booking for this property
//     const booking = await prisma.booking.findFirst({
//       where: {
//         propertyId,
//         userId,
//         status: { equals: 'CONFIRMED' }
//       }
//     });
//     if (!booking) throw new AppError('You can only review properties you have booked.', 403);

//     const review = await prisma.review.create({
//       data: {
//         propertyId,
//         userId,
//         rating: Number(rating),
//         comment,
//         images: images || []
//       }
//     });
//     res.status(201).json({ status: 'success', data: { review } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get all reviews (admin/owner)
// export const getReviews = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const reviews = await prisma.review.findMany({
//       include: { user: true, property: true }
//     });
//     res.status(200).json({ status: 'success', results: reviews.length, data: { reviews } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get reviews for a property
// export const getPropertyReviews = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { propertyId } = req.params;
//     const reviews = await prisma.review.findMany({
//       where: { propertyId },
//       include: { user: true }
//     });
//     res.status(200).json({ status: 'success', results: reviews.length, data: { reviews } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Update review (user)
// export const updateReview = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { id } = req.params;
//     const { rating, comment, images } = req.body;
//     const userId = req.user!.id;
//     const review = await prisma.review.findUnique({ where: { id } });
//     if (!review || review.userId !== userId) throw new AppError('Not authorized', 403);
//     const updated = await prisma.review.update({
//       where: { id },
//       data: { rating: Number(rating), comment, images }
//     });
//     res.status(200).json({ status: 'success', data: { review: updated } });
//   } catch (error) {
//     next(error);
//   }
// };

// // Delete review (user)
// export const deleteReview = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { id } = req.params;
//     const userId = req.user!.id;
//     const review = await prisma.review.findUnique({ where: { id } });
//     if (!review || review.userId !== userId) throw new AppError('Not authorized', 403);
//     await prisma.review.delete({ where: { id } });
//     res.status(204).json({ status: 'success', data: null });
//   } catch (error) {
//     next(error);
//   }
// }; 