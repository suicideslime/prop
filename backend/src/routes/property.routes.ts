// import express from 'express';
// import { propertyController } from '../controllers/property.controller';
// import { PropertyService } from '../services/property.service';
// import { Pool } from 'pg';
// import { validate } from '../middleware/validation.middleware';
// import { propertyCreateSchema, propertyUpdateSchema } from '../schemas/property.schema';
// import { protect } from '../middleware/auth.middleware';
// import { propertyCreateRateLimiter } from '../middleware/rateLimit.middleware';
// import { handleMultipleUploads } from '../middleware/upload.middleware';
// import { Router } from 'express';
// import { body } from 'express-validator';
// import { validateRequest } from '../middleware/validateRequest';
// import { authenticate } from '../middleware/auth';

// const router = express.Router();
// const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// const propertyService = new PropertyService(pool);

// // Create property (with image upload, authentication, validation, and rate limiting)
// router.post(
//   '/',
//   protect,
//   propertyCreateRateLimiter,
//   handleMultipleUploads('images', 10), // Accept up to 10 images
//   validate(propertyCreateSchema),
//   propertyController.createProperty
// );

// // Get all properties
// router.get('/', propertyController.getAllProperties);

// // Get property by ID
// router.get('/:id', propertyController.getPropertyById);

// // Update property
// router.put('/:id', protect, validate(propertyUpdateSchema), propertyController.updateProperty);

// // Delete property
// router.delete('/:id', protect, propertyController.deleteProperty);

// // Add image management endpoints
// router.patch(
//   '/:propertyId/images/reorder',
//   protect,
//   propertyController.reorderImages
// );

// router.delete(
//   '/:propertyId/images/:imageId',
//   protect,
//   propertyController.deleteImage
// );

// const propertyRouter = Router();

// // Create property
// propertyRouter.post(
//   '/',
//   authenticate,
//   [
//     body('title').notEmpty().withMessage('Title is required'),
//     body('description').notEmpty().withMessage('Description is required'),
//     body('location').notEmpty().withMessage('Location is required'),
//     body('price').isNumeric().withMessage('Price must be a number'),
//     body('imageUrl').isURL().withMessage('Image URL must be valid'),
//     body('amenities').isArray().withMessage('Amenities must be an array'),
//   ],
//   validateRequest,
//   propertyController.createProperty
// );

// // Get all properties with filters
// propertyRouter.get('/', propertyController.getAllProperties);

// // Get single property
// propertyRouter.get('/:id', propertyController.getPropertyById);

// // Update property
// propertyRouter.patch(
//   '/:id',
//   authenticate,
//   [
//     body('title').optional().notEmpty().withMessage('Title cannot be empty'),
//     body('description').optional().notEmpty().withMessage('Description cannot be empty'),
//     body('location').optional().notEmpty().withMessage('Location cannot be empty'),
//     body('price').optional().isNumeric().withMessage('Price must be a number'),
//     body('imageUrl').optional().isURL().withMessage('Image URL must be valid'),
//     body('amenities').optional().isArray().withMessage('Amenities must be an array'),
//   ],
//   validateRequest,
//   propertyController.updateProperty
// );

// // Delete property
// propertyRouter.delete('/:id', authenticate, propertyController.deleteProperty);

// export const propertyRoutes = router;
// export default propertyRouter; 