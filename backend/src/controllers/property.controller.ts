// // Placeholder export to make this file a module
// export {};

// import { Request, Response, NextFunction } from 'express';
// import { PropertyService } from '../services/property.service';
// import { AppError } from '../middleware/errorHandler';
// import { v4 as uuidv4 } from 'uuid';
// import { Pool } from 'pg';
// import { PrismaClient } from '@prisma/client';

// const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// const prisma = new PrismaClient();

// export class PropertyController {
//   private propertyService: PropertyService;

//   constructor(propertyService: PropertyService) {
//     this.propertyService = propertyService;
//   }

//   createProperty = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { title, description, location, price, images, amenities, bedrooms, bathrooms, max_guests, area, property_type } = req.body;
//       const ownerId = (req as any).user.userId;

//       const property = await prisma.property.create({
//         data: {
//           title,
//           description,
//           location,
//           price_per_night: parseFloat(price),
//           images,
//           host_id: ownerId,
//           amenities,
//           bedrooms: parseInt(bedrooms),
//           bathrooms: parseInt(bathrooms),
//           max_guests: parseInt(max_guests),
//           area: parseFloat(area),
//           property_type,
//         },
//       });

//       res.status(201).json({
//         data: {
//           property,
//         },
//       });
//     } catch (error) {
//       console.error('Create property error:', error);
//       res.status(500).json({
//         message: 'Error creating property',
//       });
//     }
//   };

//   getAllProperties = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const {
//         location,
//         minPrice,
//         maxPrice,
//         amenities,
//         page = '1',
//         limit = '10'
//       } = req.query;

//       const where: any = {};

//       if (location) {
//         where.location = {
//           contains: location as string,
//           mode: 'insensitive',
//         };
//       }

//       if (minPrice || maxPrice) {
//         where.price = {};
//         if (minPrice) where.price.gte = parseFloat(minPrice as string);
//         if (maxPrice) where.price.lte = parseFloat(maxPrice as string);
//       }

//       if (amenities) {
//         where.amenities = {
//           hasSome: (amenities as string).split(','),
//         };
//       }

//       // const properties = await prisma.property.findMany({
//       //   skip: (parseInt(page as string) - 1) * parseInt(limit as string),
//       //   take: parseInt(limit as string),
//       // });


//       const total = await prisma.property.count({ where });

//       res.json({
//         data: {
//           properties: [],
//           pagination: {
//             total,
//             page: parseInt(page as string),
//             limit: parseInt(limit as string),
//             pages: Math.ceil(total / parseInt(limit as string)),
//           },
//         },
//       });
//     } catch (error) {
//       console.error('Get properties error:', error);
//       res.status(500).json({
//         message: 'Error fetching properties',
//       });
//     }
//   };

//   getPropertyById = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const property = await prisma.property.findUnique({
//         where: { id: req.params.id },
//       });

//       if (!property) {
//         return res.status(404).json({
//           message: 'Property not found',
//         });
//       }

//       res.json({
//         data: {
//           property,
//         },
//       });
//     } catch (error) {
//       console.error('Get property error:', error);
//       res.status(500).json({
//         message: 'Error fetching property',
//       });
//     }
//   };

//   updateProperty = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { id } = req.params;
//       const { title, description, location, price, images, amenities } = req.body;
//       const userId = (req as any).user.userId;

//       // Check if property exists and belongs to user
//       const existingProperty = await prisma.property.findUnique({
//         where: { id },
//       });

//       if (!existingProperty) {
//         return res.status(404).json({
//           message: 'Property not found',
//         });
//       }

//       if (existingProperty.host_id !== userId) {
//         return res.status(403).json({
//           message: 'Not authorized to update this property',
//         });
//       }

//       const property = await prisma.property.update({
//         where: { id },
//         data: {
//           title,
//           description,
//           location,
//           price_per_night: price ? parseFloat(price) : undefined,
//           images: images || undefined,
//           amenities: amenities || undefined,
//         },
//       });

//       res.json({
//         data: {
//           property,
//         },
//       });
//     } catch (error) {
//       console.error('Update property error:', error);
//       res.status(500).json({
//         message: 'Error updating property',
//       });
//     }
//   };

//   deleteProperty = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { id } = req.params;
//       const userId = (req as any).user.userId;

//       // Check if property exists and belongs to user
//       const existingProperty = await prisma.property.findUnique({
//         where: { id },
//       });

//       if (!existingProperty) {
//         return res.status(404).json({
//           message: 'Property not found',
//         });
//       }

//       if (existingProperty.host_id !== userId) {
//         return res.status(403).json({
//           message: 'Not authorized to delete this property',
//         });
//       }

//       await prisma.property.delete({
//         where: { id },
//       });

//       res.status(204).send();
//     } catch (error) {
//       console.error('Delete property error:', error);
//       res.status(500).json({
//         message: 'Error deleting property',
//       });
//     }
//   };

//   reorderImages = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { propertyId } = req.params;
//       const { imageOrder } = req.body; // array of image IDs in new order
//       if (!Array.isArray(imageOrder) || imageOrder.length === 0) {
//         throw new AppError('Invalid image order', 400);
//       }
//       // Set all is_primary to false
//       await pool.query('UPDATE property_images SET is_primary = false WHERE property_id = $1', [propertyId]);
//       // Update order and set first as primary
//       for (let i = 0; i < imageOrder.length; i++) {
//         await pool.query(
//           'UPDATE property_images SET is_primary = $1 WHERE id = $2 AND property_id = $3',
//           [i === 0, imageOrder[i], propertyId]
//         );
//       }
//       res.status(200).json({ status: 'success', message: 'Image order updated' });
//     } catch (error) {
//       next(error);
//     }
//   };

//   deleteImage = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { propertyId, imageId } = req.params;
//       // Get image URL from DB
//       const imageResult = await pool.query(
//         'SELECT image_url FROM property_images WHERE id = $1 AND property_id = $2',
//         [imageId, propertyId]
//       );
//       if (imageResult.rowCount === 0) {
//         throw new AppError('Image not found', 404);
//       }
//       const imageUrl = imageResult.rows[0].image_url;
//       // Delete from DB
//       const result = await pool.query(
//         'DELETE FROM property_images WHERE id = $1 AND property_id = $2 RETURNING *',
//         [imageId, propertyId]
//       );
//       if (result.rowCount === 0) {
//         throw new AppError('Image not found', 404);
//       }
//       res.status(204).send();
//     } catch (error) {
//       next(error);
//     }
//   };
// }

// const propertyService = new PropertyService(pool);
// export const propertyController = new PropertyController(propertyService); 