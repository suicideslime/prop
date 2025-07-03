// import { Request, Response } from 'express';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export const createBooking = async (req: Request, res: Response) => {
//   const { userId, propertyId, startDate, endDate } = req.body;
//   if (!userId || !propertyId || !startDate || !endDate) {
//     return res.status(400).json({ error: 'All fields are required.' });
//   }
//   try {
//     const booking = await prisma.booking.create({
//       data: { userId, propertyId, startDate: new Date(startDate), endDate: new Date(endDate) },
//     });
//     res.status(201).json(booking);
//   } catch (err) {
//     res.status(500).json({ error: 'Booking failed.' });
//   }
// };

// export const getUserBookings = async (req: Request, res: Response) => {
//   const { userId } = req.params;
//   try {
//     const bookings = await prisma.booking.findMany({
//       where: { userId },
//       include: { property: true },
//     });
//     res.json(bookings);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch bookings.' });
//   }
// }; 