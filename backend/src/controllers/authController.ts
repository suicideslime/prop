// import { Request, Response } from 'express';
// import { PrismaClient } from '@prisma/client';
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';

// const prisma = new PrismaClient();
// const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// export const registerUser = async (req: Request, res: Response) => {
//   const { email, password, name } = req.body;
//   if (!email || !password || !name) {
//     return res.status(400).json({ error: 'All fields are required.' });
//   }
//   try {
//     const existing = await prisma.user.findUnique({ where: { email } });
//     if (existing) {
//       return res.status(409).json({ error: 'Email already in use.' });
//     }
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await prisma.user.create({
//       data: { email, password: hashedPassword, name },
//     });
//     res.status(201).json({ id: user.id, email: user.email, name: user.full_name });
//   } catch (err) {
//     res.status(500).json({ error: 'Registration failed.' });
//   }
// };

// export const loginUser = async (req: Request, res: Response) => {
//   const { email, password } = req.body;
//   if (!email || !password) {
//     return res.status(400).json({ error: 'Email and password required.' });
//   }
//   try {
//     const user = await prisma.user.findUnique({ where: { email } });
//     if (!user) {
//       return res.status(401).json({ error: 'Invalid credentials.' });
//     }
//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) {
//       return res.status(401).json({ error: 'Invalid credentials.' });
//     }
//     const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
//     res.json({ token, user: { id: user.id, email: user.email, name: user.full_name } });
//   } catch (err) {
//     res.status(500).json({ error: 'Login failed.' });
//   }
// }; 