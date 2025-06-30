// import { Request, Response } from 'express';
// import { reviewService } from '../services/review.service';

// export const reviewController = {
//   createReview: async (req: Request, res: Response) => {
//     const review = await reviewService.createReview(req.body);
//     res.status(201).json(review);
//   },

//   getAllReviews: async (req: Request, res: Response) => {
//     const reviews = await reviewService.getAllReviews(req.query);
//     res.json(reviews);
//   },

//   getReviewById: async (req: Request, res: Response) => {
//     const review = await reviewService.getReviewById(req.params.id);
//     res.json(review);
//   },

//   updateReview: async (req: Request, res: Response) => {
//     const updatedReview = await reviewService.updateReview(req.params.id, req.body);
//     res.json(updatedReview);
//   },

//   deleteReview: async (req: Request, res: Response) => {
//     await reviewService.deleteReview(req.params.id);
//     res.status(204).send();
//   }
// }; 