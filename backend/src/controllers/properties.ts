// import { Request, Response, NextFunction } from 'express';
// import { AppError } from '../middleware/errorHandler';
// import { prisma } from '../config/prisma';
// // import { uploadToS3 } from '../utils/s3';

// // Create property
// export const createProperty = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const {
//       title,
//       description,
//       price,
//       location,
//       latitude,
//       longitude,
//       bedrooms,
//       bathrooms,
//       area,
//       propertyType,
//       features,
//       amenities,
//       houseRules
//     } = req.body;

//     // Upload images to S3
//     // const images = await Promise.all(
//     //   (req.files as Express.Multer.File[]).map(file => uploadToS3(file))
//     // );

//     // const property = await prisma.property.create({
//     //   data: {
//     //     title,
//     //     description,
//     //     // price: parseFloat(price),
//     //     location,
//     //     // latitude: parseFloat(latitude),
//     //     // longitude: parseFloat(longitude),
//     //     bedrooms: parseInt(bedrooms),
//     //     bathrooms: parseInt(bathrooms),
//     //     area: parseFloat(area),
//     //     // propertyType,
//     //     images: [],
//     //     // features: JSON.parse(features),
//     //     amenities: JSON.parse(amenities),
//     //     houseRules: JSON.parse(houseRules),
//     //     ownerId: req.user!.id
//     //   }
//     // });

//   //   res.status(201).json({
//   //     status: 'success',
//   //     data: { property }
//   //   });
//   // } catch (error) {
//   //   next(error);
//     // }
//     res.status(501).json({
//       status: 'error',
//       message: 'Property creation not implemented yet'
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get all properties
// export const getProperties = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const properties = await prisma.property.findMany({
//       include: {
//         owner: {
//           select: {
//             id: true,
//             fullName: true,
//             profileImage: true
//           }
//         }
//       }
//     });

//     res.status(200).json({
//       status: 'success',
//       results: properties.length,
//       data: { properties }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get single property
// export const getProperty = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const property = await prisma.property.findUnique({
//       where: { id: req.params.id },
//       include: {
//         owner: {
//           select: {
//             id: true,
//             fullName: true,
//             profileImage: true
//           }
//         },
//         reviews: {
//           include: {
//             user: {
//               select: {
//                 id: true,
//                 fullName: true,
//                 profileImage: true
//               }
//             }
//           }
//         }
//       }
//     });

//     if (!property) {
//       throw new AppError('Property not found', 404);
//     }

//     res.status(200).json({
//       status: 'success',
//       data: { property }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Update property
// export const updateProperty = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const property = await prisma.property.findUnique({
//       where: { id: req.params.id }
//     });

//     if (!property) {
//       throw new AppError('Property not found', 404);
//     }

//     if (property.ownerId !== req.user!.id) {
//       throw new AppError('Not authorized to update this property', 403);
//     }

//     const {
//       title,
//       description,
//       price,
//       location,
//       latitude,
//       longitude,
//       bedrooms,
//       bathrooms,
//       area,
//       propertyType,
//       features,
//       amenities,
//       houseRules
//     } = req.body;

//     // Upload new images if provided
//     let images = property.images;
//     if (req.files && (req.files as Express.Multer.File[]).length > 0) {
//       const newImages = await Promise.all(
//         (req.files as Express.Multer.File[]).map(file => uploadToS3(file))
//       );
//       images = [...images, ...newImages];
//     }

//     const updatedProperty = await prisma.property.update({
//       where: { id: req.params.id },
//       data: {
//         title,
//         description,
//         price: parseFloat(price),
//         location,
//         latitude: parseFloat(latitude),
//         longitude: parseFloat(longitude),
//         bedrooms: parseInt(bedrooms),
//         bathrooms: parseInt(bathrooms),
//         area: parseFloat(area),
//         propertyType,
//         images,
//         features: JSON.parse(features),
//         amenities: JSON.parse(amenities),
//         houseRules: JSON.parse(houseRules)
//       }
//     });

//     res.status(200).json({
//       status: 'success',
//       data: { property: updatedProperty }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Delete property
// export const deleteProperty = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const property = await prisma.property.findUnique({
//       where: { id: req.params.id }
//     });

//     if (!property) {
//       throw new AppError('Property not found', 404);
//     }

//     if (property.ownerId !== req.user!.id) {
//       throw new AppError('Not authorized to delete this property', 403);
//     }

//     await prisma.property.delete({
//       where: { id: req.params.id }
//     });

//     res.status(204).json({
//       status: 'success',
//       data: null
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Search properties
// export const searchProperties = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const {
//       location,
//       minPrice,
//       maxPrice,
//       propertyType,
//       bedrooms,
//       bathrooms,
//       amenities,
//       startDate,
//       endDate,
//       guests
//     } = req.query;

//     // Build filter object
//     const filter: any = {};

//     if (location) {
//       filter.location = {
//         contains: location as string,
//         mode: 'insensitive'
//       };
//     }

//     if (minPrice || maxPrice) {
//       filter.price = {};
//       if (minPrice) filter.price.gte = parseFloat(minPrice as string);
//       if (maxPrice) filter.price.lte = parseFloat(maxPrice as string);
//     }

//     if (propertyType) {
//       filter.propertyType = propertyType;
//     }

//     if (bedrooms) {
//       filter.bedrooms = {
//         gte: parseInt(bedrooms as string)
//       };
//     }

//     if (bathrooms) {
//       filter.bathrooms = {
//         gte: parseInt(bathrooms as string)
//       };
//     }

//     if (amenities) {
//       filter.amenities = {
//         hasSome: (amenities as string).split(',')
//       };
//     }

//     // Check availability if dates are provided
//     if (startDate && endDate) {
//       const bookings = await prisma.booking.findMany({
//         where: {
//           OR: [
//             {
//               AND: [
//                 { startDate: { lte: new Date(startDate as string) } },
//                 { endDate: { gte: new Date(startDate as string) } }
//               ]
//             },
//             {
//               AND: [
//                 { startDate: { lte: new Date(endDate as string) } },
//                 { endDate: { gte: new Date(endDate as string) } }
//               ]
//             }
//           ],
//           status: 'CONFIRMED'
//         },
//         select: {
//           propertyId: true
//         }
//       });

//       const bookedPropertyIds = bookings.map(booking => booking.propertyId);
//       filter.id = {
//         notIn: bookedPropertyIds
//       };
//     }

//     const properties = await prisma.property.findMany({
//       where: filter,
//       include: {
//         owner: {
//           select: {
//             id: true,
//             fullName: true,
//             profileImage: true
//           }
//         }
//       }
//     });

//     res.status(200).json({
//       status: 'success',
//       results: properties.length,
//       data: { properties }
//     });
//   } catch (error) {
//     next(error);
//   }
// }; 