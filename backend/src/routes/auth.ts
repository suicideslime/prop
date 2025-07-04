import express from 'express'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = express.Router()
const prisma = new PrismaClient()

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { email, password, role, full_name } = req.body

    // Debug log
    console.log('Registering email:', email);

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    // Debug log
    console.log('Existing user:', existingUser);

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        full_name,
        role
      }
    })

    // Create notification preferences
    await prisma.notificationPreferences.create({
      data: {
        user_id: user.id,
        email_notifications: true,
        sms_notifications: true,
        marketing_emails: false
      }
    })

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    )

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role
      },
      token
    })
    return
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Error creating user' })
    return
  }
})

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password)

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    )

    res.json({
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role
      },
      token
    })
    return
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Error logging in' })
    return
  }
})

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') 

    const user = await prisma.user.findUnique({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        where: { id: (decoded as any).userId },
        select: {
            id: true,
            email: true,
            full_name: true,
            role: true,
            phone_number: true,
            created_at: true,
            updated_at: true,
        },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json(user)
    return
  } catch (error) {
    console.error('Get current user error:', error)
    res.status(401).json({ error: 'Invalid token' })
    return
  }
})

export default router 