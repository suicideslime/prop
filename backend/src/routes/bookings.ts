// import express from 'express'
// import { PrismaClient } from '@prisma/client'
// import { z } from 'zod'
// import { protect } from '../middleware/auth'

// const router = express.Router()
// const prisma = new PrismaClient()

// // Validation schemas
// const createBookingSchema = z.object({
//   property_id: z.string().uuid(),
//   check_in: z.string().transform(str => new Date(str)),
//   check_out: z.string().transform(str => new Date(str)),
//   total_price: z.number().positive()
// })

// const updateBookingSchema = z.object({
//   status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'])
// })

// // Get all bookings for the authenticated user
// router.get('/', protect, async (req, res) => {
//   try {
//     const {
//       page = '1',
//       limit = '10',
//       status
//     } = req.query

//     const skip = (parseInt(page as string) - 1) * parseInt(limit as string)
//     const take = parseInt(limit as string)

//     const where: any = { user_id: req.user!.id }
//     if (status) where.status = status

//     const [bookings, total] = await Promise.all([
//       prisma.booking.findMany({
//         where,
//         include: {
//           property: {
//             select: {
//               id: true,
//               title: true,
//               location: true,
//               images: true,
//               host: {
//                 select: {
//                   id: true,
//                   full_name: true,
//                   email: true,
//                   phone_number: true
//                 }
//               }
//             }
//           },
//           payment: true,
//           review: true
//         },
//         orderBy: { created_at: 'desc' },
//         skip,
//         take
//       }),
//       prisma.booking.count({ where })
//     ])

//     return res.json({
//       bookings,
//       pagination: {
//         total,
//         pages: Math.ceil(total / take),
//         currentPage: parseInt(page as string),
//         limit: take
//       }
//     })
//   } catch (error) {
//     console.error('Error fetching bookings:', error)
//     return res.status(500).json({ error: 'Error fetching bookings' })
//   }
// })

// // Get booking by ID
// router.get('/:id', protect, async (req, res) => {
//   try {
//     const booking = await prisma.booking.findUnique({
//       where: { id: req.params.id },
//       include: {
//         property: {
//           select: {
//             id: true,
//             title: true,
//             location: true,
//             images: true,
//             host: {
//               select: {
//                 id: true,
//                 full_name: true,
//                 email: true,
//                 phone_number: true
//               }
//             }
//           }
//         },
//         payment: true,
//         review: true
//       }
//     })

//     if (!booking) {
//       return res.status(404).json({ error: 'Booking not found' })
//     }

//     // Check if user is authorized to view this booking
//     if (booking.user_id !== req.user!.id && booking.property.host.id !== req.user!.id) {
//       return res.status(403).json({ error: 'Not authorized to view this booking' })
//     }

//     return res.json(booking)
//   } catch (error) {
//     console.error('Error fetching booking:', error)
//     return res.status(500).json({ error: 'Error fetching booking' })
//   }
// })

// // Create new booking
// router.post('/', protect, async (req, res) => {
//   try {
//     const validatedData = createBookingSchema.parse(req.body)

//     // Check if property exists and is available
//     const property = await prisma.property.findUnique({
//       where: { id: validatedData.property_id }
//     })

//     if (!property) {
//       return res.status(404).json({ error: 'Property not found' })
//     }

//     // Check for overlapping bookings
//     const overlappingBooking = await prisma.booking.findFirst({
//       where: {
//         property_id: validatedData.property_id,
//         status: { not: 'CANCELLED' },
//         OR: [
//           {
//             AND: [
//               { check_in: { lte: validatedData.check_in } },
//               { check_out: { gt: validatedData.check_in } }
//             ]
//           },
//           {
//             AND: [
//               { check_in: { lt: validatedData.check_out } },
//               { check_out: { gte: validatedData.check_out } }
//             ]
//           }
//         ]
//       }
//     })

//     if (overlappingBooking) {
//       return res.status(400).json({ error: 'Property is already booked for these dates' })
//     }

//     const booking = await prisma.booking.create({
//       data: {
//         user_id: req.user!.id,
//         property_id: validatedData.property_id,
//         check_in: validatedData.check_in,
//         check_out: validatedData.check_out,
//         total_price: validatedData.total_price,
//         status: 'PENDING'
//       },
//       include: {
//         property: {
//           select: {
//             id: true,
//             title: true,
//             location: true,
//             images: true,
//             host: {
//               select: {
//                 id: true,
//                 full_name: true,
//                 email: true,
//                 phone_number: true
//               }
//             }
//           }
//         }
//       }
//     })

//     res.status(201).json(booking)
//     return
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({ error: error.errors })
//     }
//     console.error('Error creating booking:', error)
//     return res.status(500).json({ error: 'Error creating booking' })
//   }
// })

// // Update booking status
// router.patch('/:id/status', protect, async (req, res) => {
//   try {
//     const { status } = updateBookingSchema.parse(req.body)

//     const booking = await prisma.booking.findUnique({
//       where: { id: req.params.id },
//       include: {
//         property: {
//           select: {
//             host_id: true
//           }
//         }
//       }
//     })

//     if (!booking) {
//       return res.status(404).json({ error: 'Booking not found' })
//     }

//     // Check if user is authorized to update this booking
//     if (booking.user_id !== req.user!.id && booking.property.host_id !== req.user!.id) {
//       return res.status(403).json({ error: 'Not authorized to update this booking' })
//     }

//     // Only allow certain status transitions
//     const validTransitions: Record<string, string[]> = {
//       PENDING: ['CONFIRMED', 'CANCELLED'],
//       CONFIRMED: ['COMPLETED', 'CANCELLED'],
//       CANCELLED: [],
//       COMPLETED: []
//     }

//     if (!validTransitions[booking.status].includes(status)) {
//       return res.status(400).json({ error: `Cannot change status from ${booking.status} to ${status}` })
//     }

//     const updatedBooking = await prisma.booking.update({
//       where: { id: req.params.id },
//       data: { status },
//       include: {
//         property: {
//           select: {
//             id: true,
//             title: true,
//             location: true,
//             images: true,
//             host: {
//               select: {
//                 id: true,
//                 full_name: true,
//                 email: true,
//                 phone_number: true
//               }
//             }
//           }
//         },
//         payment: true,
//         review: true
//       }
//     })

//     return res.json(updatedBooking)
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({ error: error.errors })
//     }
//     console.error('Error updating booking:', error)
//     return res.status(500).json({ error: 'Error updating booking' })
//   }
// })

// // Cancel booking
// router.post('/:id/cancel', protect, async (req, res) => {
//   try {
//     const booking = await prisma.booking.findUnique({
//       where: { id: req.params.id },
//       include: {
//         property: {
//           select: {
//             host_id: true
//           }
//         }
//       }
//     })

//     if (!booking) {
//       return res.status(404).json({ error: 'Booking not found' })
//     }

//     // Check if user is authorized to cancel this booking
//     if (booking.user_id !== req.user!.id && booking.property.host_id !== req.user!.id) {
//       return res.status(403).json({ error: 'Not authorized to cancel this booking' })
//     }

//     // Check if booking can be cancelled
//     if (booking.status === 'CANCELLED') {
//       return res.status(400).json({ error: 'Booking is already cancelled' })
//     }

//     if (booking.status === 'COMPLETED') {
//       return res.status(400).json({ error: 'Cannot cancel a completed booking' })
//     }

//     const updatedBooking = await prisma.booking.update({
//       where: { id: req.params.id },
//       data: { status: 'CANCELLED' },
//       include: {
//         property: {
//           select: {
//             id: true,
//             title: true,
//             location: true,
//             images: true,
//             host: {
//               select: {
//                 id: true,
//                 full_name: true,
//                 email: true,
//                 phone_number: true
//               }
//             }
//           }
//         },
//         payment: true,
//         review: true
//       }
//     })

//     return res.json(updatedBooking)
//   } catch (error) {
//     console.error('Error cancelling booking:', error)
//     return res.status(500).json({ error: 'Error cancelling booking' })
//   }
// })

// export default router 