// import { Request, Response, NextFunction } from 'express';
// import BookingService from '../services/booking.service';
// import { AppError } from '../middleware/errorHandler';
// import { getPool } from '../config/database';
// import { BookingCreateRequest } from '../types';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export class BookingController {
//   private bookingService: BookingService;

//   constructor(bookingService: BookingService) {
//     this.bookingService = bookingService;
//   }

//   createBooking = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { propertyId, startDate, endDate, guests } = req.body;
//       const userId = (req as any).user.userId;

//       // Check if property exists
//       const property = await prisma.property.findUnique({
//         where: { id: propertyId },
//       });

//       if (!property) {
//         return res.status(404).json({
//           message: 'Property not found',
//         });
//       }

//       // Check for overlapping bookings
//       const overlappingBooking = await prisma.booking.findFirst({
//         where: {
//           propertyId,
//           OR: [
//             {
//               AND: [
//                 { startDate: { lte: new Date(startDate) } },
//                 { endDate: { gt: new Date(startDate) } },
//               ],
//             },
//             {
//               AND: [
//                 { startDate: { lt: new Date(endDate) } },
//                 { endDate: { gte: new Date(endDate) } },
//               ],
//             },
//           ],
//         },
//       });

//       if (overlappingBooking) {
//         return res.status(400).json({
//           message: 'Property is not available for the selected dates',
//         });
//       }

//       const booking = await prisma.booking.create({
//         data: {
//           userId,
//           propertyId,
//           startDate: new Date(startDate),
//           endDate: new Date(endDate),
//           guests,
//         },
//         include: {
//           property: true,
//         },
//       });

//       res.status(201).json({
//         data: {
//           booking,
//         },
//       });
//     } catch (error) {
//       console.error('Create booking error:', error);
//       res.status(500).json({
//         message: 'Error creating booking',
//       });
//     }
//   };

//   getBookings = async (req: Request, res: Response) => {
//     try {
//       const userId = (req as any).user.userId;
//       const { status } = req.query;

//       const where: any = { userId };
//       if (status) {
//         where.status = status;
//       }

//       const bookings = await prisma.booking.findMany({
//         where,
//         include: {
//           property: true,
//         },
//         orderBy: {
//           createdAt: 'desc',
//         },
//       });

//       res.json({
//         data: {
//           bookings,
//         },
//       });
//     } catch (error) {
//       console.error('Get bookings error:', error);
//       res.status(500).json({
//         message: 'Error fetching bookings',
//       });
//     }
//   };

//   getBooking = async (req: Request, res: Response) => {
//     try {
//       const { id } = req.params;
//       const userId = (req as any).user.userId;

//       const booking = await prisma.booking.findUnique({
//         where: { id },
//         include: {
//           property: true,
//         },
//       });

//       if (!booking) {
//         return res.status(404).json({
//           message: 'Booking not found',
//         });
//       }

//       if (booking.userId !== userId) {
//         return res.status(403).json({
//           message: 'Not authorized to view this booking',
//         });
//       }

//       res.json({
//         data: {
//           booking,
//         },
//       });
//     } catch (error) {
//       console.error('Get booking error:', error);
//       res.status(500).json({
//         message: 'Error fetching booking',
//       });
//     }
//   };

//   updateBooking = async (req: Request, res: Response) => {
//     try {
//       const { id } = req.params;
//       const { status } = req.body;
//       const userId = (req as any).user.userId;

//       const booking = await prisma.booking.findUnique({
//         where: { id },
//       });

//       if (!booking) {
//         return res.status(404).json({
//           message: 'Booking not found',
//         });
//       }

//       if (booking.userId !== userId) {
//         return res.status(403).json({
//           message: 'Not authorized to update this booking',
//         });
//       }

//       const updatedBooking = await prisma.booking.update({
//         where: { id },
//         data: { status },
//         include: {
//           property: true,
//         },
//       });

//       res.json({
//         data: {
//           booking: updatedBooking,
//         },
//       });
//     } catch (error) {
//       console.error('Update booking error:', error);
//       res.status(500).json({
//         message: 'Error updating booking',
//       });
//     }
//   };

//   deleteBooking = async (req: Request, res: Response) => {
//     try {
//       const { id } = req.params;
//       const userId = (req as any).user.userId;

//       const booking = await prisma.booking.findUnique({
//         where: { id },
//       });

//       if (!booking) {
//         return res.status(404).json({
//           message: 'Booking not found',
//         });
//       }

//       if (booking.userId !== userId) {
//         return res.status(403).json({
//           message: 'Not authorized to delete this booking',
//         });
//       }

//       await prisma.booking.delete({
//         where: { id },
//       });

//       res.status(204).send();
//     } catch (error) {
//       console.error('Delete booking error:', error);
//       res.status(500).json({
//         message: 'Error deleting booking',
//       });
//     }
//   };
// }

// // Get user's bookings
// export const getUserBookings = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const {
//       status,
//       startDate,
//       endDate,
//       page = '1',
//       limit = '10',
//     } = req.query;

//     let query = `
//       SELECT b.*, 
//              p.title as property_title,
//              p.location as property_location,
//              p.price as property_price,
//              (SELECT image_url FROM property_images WHERE property_id = p.id AND is_primary = true LIMIT 1) as property_image
//       FROM bookings b
//       LEFT JOIN properties p ON b.property_id = p.id
//       WHERE b.user_id = $1
//     `;
//     const values: unknown[] = [req.user?.id];
//     let valueIndex = 2;

//     if (status) {
//       query += ` AND b.status = $${valueIndex}`;
//       values.push(status);
//       valueIndex++;
//     }

//     if (startDate) {
//       query += ` AND b.start_date >= $${valueIndex}`;
//       values.push(startDate);
//       valueIndex++;
//     }

//     if (endDate) {
//       query += ` AND b.end_date <= $${valueIndex}`;
//       values.push(endDate);
//       valueIndex++;
//     }

//     // Add sorting
//     query += ' ORDER BY b.created_at DESC';

//     // Add pagination
//     const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
//     query += ` LIMIT $${valueIndex} OFFSET $${valueIndex + 1}`;
//     values.push(limit, offset);

//     const result = await getPool().query(query, values);

//     // Get total count for pagination
//     const countQuery = query.split('ORDER BY')[0].replace('SELECT b.*,', 'SELECT COUNT(*)');
//     const countResult = await getPool().query(countQuery, values.slice(0, -2));
//     const total = parseInt(countResult.rows[0].count);

//     res.status(200).json({
//       status: 'success',
//       data: {
//         bookings: result.rows,
//         pagination: {
//           total,
//           page: parseInt(page as string),
//           limit: parseInt(limit as string),
//           pages: Math.ceil(total / parseInt(limit as string)),
//         },
//       },
//     });
//   } catch (error: unknown) {
//     next(error);
//   }
// };

// // Get property owner's bookings
// export const getPropertyOwnerBookings = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const {
//       status,
//       startDate,
//       endDate,
//       page = '1',
//       limit = '10',
//     } = req.query;

//     let query = `
//       SELECT b.*, 
//              p.title as property_title,
//              p.location as property_location,
//              u.first_name as user_first_name,
//              u.last_name as user_last_name,
//              u.email as user_email
//       FROM bookings b
//       LEFT JOIN properties p ON b.property_id = p.id
//       LEFT JOIN users u ON b.user_id = u.id
//       WHERE p.owner_id = $1
//     `;
//     const values: unknown[] = [req.user?.id];
//     let valueIndex = 2;

//     if (status) {
//       query += ` AND b.status = $${valueIndex}`;
//       values.push(status);
//       valueIndex++;
//     }

//     if (startDate) {
//       query += ` AND b.start_date >= $${valueIndex}`;
//       values.push(startDate);
//       valueIndex++;
//     }

//     if (endDate) {
//       query += ` AND b.end_date <= $${valueIndex}`;
//       values.push(endDate);
//       valueIndex++;
//     }

//     // Add sorting
//     query += ' ORDER BY b.created_at DESC';

//     // Add pagination
//     const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
//     query += ` LIMIT $${valueIndex} OFFSET $${valueIndex + 1}`;
//     values.push(limit, offset);

//     const result = await getPool().query(query, values);

//     // Get total count for pagination
//     const countQuery = query.split('ORDER BY')[0].replace('SELECT b.*,', 'SELECT COUNT(*)');
//     const countResult = await getPool().query(countQuery, values.slice(0, -2));
//     const total = parseInt(countResult.rows[0].count);

//     res.status(200).json({
//       status: 'success',
//       data: {
//         bookings: result.rows,
//         pagination: {
//           total,
//           page: parseInt(page as string),
//           limit: parseInt(limit as string),
//           pages: Math.ceil(total / parseInt(limit as string)),
//         },
//       },
//     });
//   } catch (error: unknown) {
//     next(error);
//   }
// };

// // Update booking status
// export const updateBookingStatus = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const client = await getPool().connect();
//   try {
//     await client.query('BEGIN');

//     const { id } = req.params;
//     const { status } = req.body;

//     // Check if booking exists
//     const bookingResult = await client.query(
//       `SELECT b.*, p.owner_id, p.title
//        FROM bookings b
//        LEFT JOIN properties p ON b.property_id = p.id
//        WHERE b.id = $1`,
//       [id]
//     );

//     if (bookingResult.rows.length === 0) {
//       return next(new AppError('Booking not found', 404));
//     }

//     const booking = bookingResult.rows[0];

//     // Check if user is authorized (either the booker or the property owner)
//     if (
//       booking.user_id !== req.user?.id &&
//       booking.owner_id !== req.user?.id
//     ) {
//       return next(
//         new AppError('You are not authorized to update this booking', 403)
//       );
//     }

//     // Update booking status
//     const updateResult = await client.query(
//       `UPDATE bookings 
//        SET status = $1, updated_at = CURRENT_TIMESTAMP
//        WHERE id = $2
//        RETURNING *`,
//       [status, id]
//     );

//     // Create notification
//     const notificationMessage =
//       status === 'confirmed'
//         ? `Your booking for ${booking.title} has been confirmed`
//         : status === 'cancelled'
//         ? `Your booking for ${booking.title} has been cancelled`
//         : `Your booking for ${booking.title} has been marked as ${status}`;

//     await client.query(
//       `INSERT INTO notifications (user_id, type, message)
//        VALUES ($1, $2, $3)`,
//       [booking.user_id, 'booking_update', notificationMessage]
//     );

//     await client.query('COMMIT');

//     res.status(200).json({
//       status: 'success',
//       data: {
//         booking: updateResult.rows[0],
//       },
//     });
//   } catch (error: unknown) {
//     await client.query('ROLLBACK');
//     next(error);
//   } finally {
//     client.release();
//   }
// }; 