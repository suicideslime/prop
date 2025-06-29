import express from 'express'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'
import { protect } from '../middleware/auth'

const router = express.Router()
const prisma = new PrismaClient()

// Validation schemas
const createReviewSchema = z.object({
  booking_id: z.string().uuid(),
  rating: z.number().min(1).max(5),
  comment: z.string().min(1).max(1000)
})

const updateReviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(1).max(1000)
})

// Get all reviews for a property
router.get('/property/:propertyId', async (req, res) => {
  try {
    const {
      page = '1',
      limit = '10'
    } = req.query

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)
    const take = parseInt(limit as string)

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where: {
          booking: {
            property_id: req.params.propertyId
          }
        },
        include: {
          user: {
            select: {
              id: true,
              full_name: true,
              avatar_url: true
            }
          },
          booking: {
            select: {
              check_in: true,
              check_out: true
            }
          }
        },
        orderBy: { created_at: 'desc' },
        skip,
        take
      }),
      prisma.review.count({
        where: {
          booking: {
            property_id: req.params.propertyId
          }
        }
      })
    ])

    res.json({
      reviews,
      pagination: {
        total,
        pages: Math.ceil(total / take),
        currentPage: parseInt(page as string),
        limit: take
      }
    })
  } catch (error) {
    console.error('Error fetching reviews:', error)
    res.status(500).json({ error: 'Error fetching reviews' })
  }
})

// Get review by ID
router.get('/:id', async (req, res) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id },
      include: {
        user: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true
          }
        },
        booking: {
          select: {
            id: true,
            check_in: true,
            check_out: true,
            property: {
              select: {
                id: true,
                title: true,
                location: true,
                images: true
              }
            }
          }
        }
      }
    })

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    return res.json(review)
  } catch (error) {
    console.error('Error fetching review:', error)
    return res.status(500).json({ error: 'Error fetching review' })
  }
})

// Create new review
router.post('/', protect, async (req, res) => {
  try {
    const validatedData = createReviewSchema.parse(req.body)

    // Check if booking exists and belongs to user
    const booking = await prisma.booking.findUnique({
      where: { id: validatedData.booking_id },
      include: {
        property: {
          select: {
            id: true,
            host_id: true
          }
        }
      }
    })

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    if (booking.user_id !== req.user!.id) {
      return res.status(403).json({ error: 'Not authorized to create review for this booking' })
    }

    // Check if booking is completed
    if (booking.status !== 'COMPLETED') {
      return res.status(400).json({ error: 'Can only review completed bookings' })
    }

    // Check if review already exists
    const existingReview = await prisma.review.findFirst({
      where: { booking_id: validatedData.booking_id }
    })

    if (existingReview) {
      return res.status(400).json({ error: 'Review already exists for this booking' })
    }

    const review = await prisma.review.create({
      data: {
        booking_id: validatedData.booking_id,
        user_id: req.user!.id,
        property_id: booking.property.id,
        rating: validatedData.rating,
        comment: validatedData.comment
      },
      include: {
        user: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true
          }
        },
        booking: {
          select: {
            check_in: true,
            check_out: true,
            property: {
              select: {
                id: true,
                title: true,
                location: true,
                images: true
              }
            }
          }
        }
      }
    })

    return res.status(201).json(review)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error('Error creating review:', error)
    return res.status(500).json({ error: 'Error creating review' })
  }
})

// Update review
router.put('/:id', protect, async (req, res) => {
  try {
    const validatedData = updateReviewSchema.parse(req.body)

    const review = await prisma.review.findUnique({
      where: { id: req.params.id }
    })

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    // Check if user is authorized to update this review
    if (review.user_id !== req.user!.id) {
      return res.status(403).json({ error: 'Not authorized to update this review' })
    }

    const updatedReview = await prisma.review.update({
      where: { id: req.params.id },
      data: {
        rating: validatedData.rating,
        comment: validatedData.comment
      },
      include: {
        user: {
          select: {
            id: true,
            full_name: true,
            avatar_url: true
          }
        },
        booking: {
          select: {
            check_in: true,
            check_out: true,
            property: {
              select: {
                id: true,
                title: true,
                location: true,
                images: true
              }
            }
          }
        }
      }
    })

    return res.json(updatedReview)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error('Error updating review:', error)
    return res.status(500).json({ error: 'Error updating review' })
  }
})

// Delete review
router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id }
    })

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    // Check if user is authorized to delete this review
    if (review.user_id !== req.user!.id) {
      return res.status(403).json({ error: 'Not authorized to delete this review' })
    }

    await prisma.review.delete({
      where: { id: req.params.id }
    })

    return res.status(204).send()
  } catch (error) {
    console.error('Error deleting review:', error)
    return res.status(500).json({ error: 'Error deleting review' })
  }
})

export default router 