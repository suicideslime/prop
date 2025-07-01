import express from 'express'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'
import { protect } from '../middleware/auth'
import { prisma } from '../config/prisma'

const router = express.Router()

// Validation schemas
const addToWishlistSchema = z.object({
  property_id: z.string().uuid()
})

// Get user's wishlist
router.get('/', protect, async (req, res) => {
  try {
    const {
      page = '1',
      limit = '10'
    } = req.query

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)
    const take = parseInt(limit as string)

    const [wishlistItems, total] = await Promise.all([
      prisma.wishlist.findMany({
        where: { user_id: req.user!.id },
        include: {
          property: {
            select: {
              id: true,
              title: true,
              description: true,
              location: true,
              price_per_night: true,
              images: true,
              bedrooms: true,
              bathrooms: true,
              area: true,
              amenities: true,
              host: {
                select: {
                  id: true,
                  full_name: true,
                  email: true,
                  phone_number: true
                }
              }
            }
          }
        },
        orderBy: { created_at: 'desc' },
        skip,
        take
      }),
      prisma.wishlist.count({
        where: { user_id: req.user!.id }
      })
    ])

    res.json({
      wishlist: wishlistItems,
      pagination: {
        total,
        pages: Math.ceil(total / take),
        currentPage: parseInt(page as string),
        limit: take
      }
    })
  } catch (error) {
    console.error('Error fetching wishlist:', error)
    res.status(500).json({ error: 'Error fetching wishlist' })
  }
})

// Add property to wishlist
router.post('/', protect, async (req, res) => {
  try {
    const { property_id } = addToWishlistSchema.parse(req.body)

    // Check if property exists
    const property = await prisma.property.findUnique({
      where: { id: property_id }
    })

    if (!property) {
      return res.status(404).json({ error: 'Property not found' })
    }

    // Check if property is already in wishlist
    const existingWishlistItem = await prisma.wishlist.findFirst({
      where: {
        user_id: req.user!.id,
        property_id
      }
    })

    if (existingWishlistItem) {
      return res.status(400).json({ error: 'Property is already in wishlist' })
    }

    const wishlistItem = await prisma.wishlist.create({
      data: {
        user_id: req.user!.id,
        property_id
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            description: true,
            location: true,
            price_per_night: true,
            images: true,
            bedrooms: true,
            bathrooms: true,
            area: true,
            amenities: true,
            host: {
              select: {
                id: true,
                full_name: true,
                email: true,
                phone_number: true
              }
            }
          }
        }
      }
    })

    return res.status(201).json(wishlistItem)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error('Error adding to wishlist:', error)
    return res.status(500).json({ error: 'Error adding to wishlist' })
  }
})

// Remove property from wishlist
router.delete('/:propertyId', protect, async (req, res) => {
  try {
    const wishlistItem = await prisma.wishlist.findFirst({
      where: {
        user_id: req.user!.id,
        property_id: req.params.propertyId
      }
    })

    if (!wishlistItem) {
      return res.status(404).json({ error: 'Property not found in wishlist' })
    }

    await prisma.wishlist.delete({
      where: { id: wishlistItem.id }
    })

    return res.status(204).send()
  } catch (error) {
    console.error('Error removing from wishlist:', error)
    return res.status(500).json({ error: 'Error removing from wishlist' })
  }
})

// Check if property is in wishlist
router.get('/check/:propertyId', protect, async (req, res) => {
  try {
    const wishlistItem = await prisma.wishlist.findFirst({
      where: {
        user_id: req.user!.id,
        property_id: req.params.propertyId
      }
    })

    res.json({ inWishlist: !!wishlistItem })
  } catch (error) {
    console.error('Error checking wishlist:', error)
    res.status(500).json({ error: 'Error checking wishlist' })
  }
})

export default router 