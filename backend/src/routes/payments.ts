// import express from 'express'
// import { PrismaClient } from '@prisma/client'
// import { z } from 'zod'
// import { protect } from '../middleware/auth'

// const router = express.Router()
// const prisma = new PrismaClient()

// // Validation schemas
// const createPaymentSchema = z.object({
//   booking_id: z.string().uuid(),
//   amount: z.number().positive(),
//   currency: z.string().length(3),
//   payment_method: z.enum(['CARD', 'BANK_TRANSFER', 'PAYPAL']),
//   payment_intent_id: z.string().optional(),
//   payment_method_details: z.record(z.any()).optional()
// })

// const updatePaymentSchema = z.object({
//   status: z.enum(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED']),
//   refund_amount: z.number().positive().optional(),
//   refund_reason: z.string().optional()
// })

// // Get all payments for the authenticated user
// router.get('/', protect, async (req, res) => {
//   try {
//     const {
//       page = '1',
//       limit = '10',
//       status
//     } = req.query

//     const skip = (parseInt(page as string) - 1) * parseInt(limit as string)
//     const take = parseInt(limit as string)

//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     const where: any = {
//       booking: {
//         user_id: req.user!.id
//       }
//     }
//     if (status) where.status = status

//     const [payments, total] = await Promise.all([
//       prisma.payment.findMany({
//         where,
//         include: {
//           booking: {
//             select: {
//               id: true,
//               check_in: true,
//               check_out: true,
//               total_price: true,
//               status: true,
//               property: {
//                 select: {
//                   id: true,
//                   title: true,
//                   location: true,
//                   images: true
//                 }
//               }
//             }
//           }
//         },
//         orderBy: { created_at: 'desc' },
//         skip,
//         take
//       }),
//       prisma.payment.count({ where })
//     ])

//     return res.json({
//       payments,
//       pagination: {
//         total,
//         pages: Math.ceil(total / take),
//         currentPage: parseInt(page as string),
//         limit: take
//       }
//     })
//   } catch (error) {
//     console.error('Error fetching payments:', error)
//     return res.status(500).json({ error: 'Error fetching payments' })
//   }
// })

// // Get payment by ID
// router.get('/:id', protect, async (req, res) => {
//   try {
//     const payment = await prisma.payment.findUnique({
//       where: { id: req.params.id },
//       include: {
//         booking: {
//           select: {
//             id: true,
//             check_in: true,
//             check_out: true,
//             total_price: true,
//             status: true,
//             user_id: true,
//             property: {
//               select: {
//                 id: true,
//                 title: true,
//                 location: true,
//                 images: true,
//                 host: {
//                   select: {
//                     id: true,
//                     full_name: true,
//                     email: true,
//                     phone_number: true
//                   }
//                 }
//               }
//             }
//           }
//         }
//       }
//     })

//     if (!payment) {
//       return res.status(404).json({ error: 'Payment not found' })
//     }

//     // Check if user is authorized to view this payment
//     if (payment.booking.user_id !== req.user!.id && payment.booking.property.host.id !== req.user!.id) {
//       return res.status(403).json({ error: 'Not authorized to view this payment' })
//     }

//     return res.json(payment)
//   } catch (error) {
//     console.error('Error fetching payment:', error)
//     return res.status(500).json({ error: 'Error fetching payment' })
//   }
// })

// // Create new payment
// router.post('/', protect, async (req, res) => {
//   try {
//     const validatedData = createPaymentSchema.parse(req.body)

//     // Check if booking exists and belongs to user
//     const booking = await prisma.booking.findUnique({
//       where: { id: validatedData.booking_id },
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

//     if (booking.user_id !== req.user!.id) {
//       return res.status(403).json({ error: 'Not authorized to create payment for this booking' })
//     }

//     // Check if booking already has a payment
//     const existingPayment = await prisma.payment.findFirst({
//       where: { booking_id: validatedData.booking_id }
//     })

//     if (existingPayment) {
//       return res.status(400).json({ error: 'Payment already exists for this booking' })
//     }

//     const payment = await prisma.payment.create({
//       data: {
//         booking_id: validatedData.booking_id,
//         amount: validatedData.amount,
//         currency: validatedData.currency,
//         payment_method: validatedData.payment_method,
//         payment_intent_id: validatedData.payment_intent_id,
//         payment_method_details: validatedData.payment_method_details,
//         status: 'PENDING'
//       },
//       include: {
//         booking: {
//           select: {
//             id: true,
//             check_in: true,
//             check_out: true,
//             total_price: true,
//             status: true,
//             property: {
//               select: {
//                 id: true,
//                 title: true,
//                 location: true,
//                 images: true
//               }
//             }
//           }
//         }
//       }
//     })

//     res.status(201).json(payment)
//     return
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({ error: error.errors })
//     }
//     console.error('Error creating payment:', error)
//     return res.status(500).json({ error: 'Error creating payment' })
//   }
// })

// // Update payment status
// router.patch('/:id/status', protect, async (req, res) => {
//   try {
//     const { status, refund_amount, refund_reason } = updatePaymentSchema.parse(req.body)

//     const payment = await prisma.payment.findUnique({
//       where: { id: req.params.id },
//       include: {
//         booking: {
//           select: {
//             user_id: true,
//             property: {
//               select: {
//                 host_id: true
//               }
//             }
//           }
//         }
//       }
//     })

//     if (!payment) {
//       return res.status(404).json({ error: 'Payment not found' })
//     }

//     // Check if user is authorized to update this payment
//     if (payment.booking.user_id !== req.user!.id && payment.booking.property.host_id !== req.user!.id) {
//       return res.status(403).json({ error: 'Not authorized to update this payment' })
//     }

//     // Only allow certain status transitions
//     const validTransitions: Record<string, string[]> = {
//       PENDING: ['PROCESSING', 'FAILED'],
//       PROCESSING: ['COMPLETED', 'FAILED'],
//       COMPLETED: ['REFUNDED'],
//       FAILED: ['PENDING'],
//       REFUNDED: []
//     }

//     if (!validTransitions[payment.status].includes(status)) {
//       return res.status(400).json({ error: `Cannot change status from ${payment.status} to ${status}` })
//     }

//     // Validate refund data
//     if (status === 'REFUNDED') {
//       if (!refund_amount) {
//         return res.status(400).json({ error: 'Refund amount is required for refund status' })
//       }
//       if (refund_amount > payment.amount) {
//         return res.status(400).json({ error: 'Refund amount cannot exceed payment amount' })
//       }
//     }

//     const updatedPayment = await prisma.payment.update({
//       where: { id: req.params.id },
//       data: {
//         status,
//         ...(status === 'REFUNDED' && {
//           refund_amount,
//           refund_reason
//         })
//       },
//       include: {
//         booking: {
//           select: {
//             id: true,
//             check_in: true,
//             check_out: true,
//             total_price: true,
//             status: true,
//             property: {
//               select: {
//                 id: true,
//                 title: true,
//                 location: true,
//                 images: true
//               }
//             }
//           }
//         }
//       }
//     })

//     return res.json(updatedPayment)
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({ error: error.errors })
//     }
//     console.error('Error updating payment:', error)
//     return res.status(500).json({ error: 'Error updating payment' })
//   }
// })

// export default router 