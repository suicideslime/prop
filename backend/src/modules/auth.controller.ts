// // Placeholder export to make this file a module
// export {};

// import { Request, Response, NextFunction } from 'express';
// import bcrypt from 'bcryptjs';
// import jwt, { Secret, SignOptions } from 'jsonwebtoken';
// import { Pool } from 'pg';
// import { AppError } from '../middleware/errorHandler';
// // import { securityConfig } from '../config/security';
// import { registerSchema, loginSchema, updatePasswordSchema } from '../schemas/auth.schema';
// import { AuthService } from '../services/auth.service';
// import { User } from '../types';
// import { PrismaClient } from '@prisma/client';

// const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
// const prisma = new PrismaClient();

// const generateTokens = (user: Omit<User, 'password_hash'>) => {
//   const accessToken = jwt.sign(
//     {
//       id: user.id,
//       email: user.email,
//       role: user.role,
//       type: 'access',
//     },
//     JWT_SECRET,
//     { expiresIn: new Date(Date.now()+112).toString() } as SignOptions
//   );

//   const refreshToken = jwt.sign(
//     {
//       id: user.id,
//       email: user.email,
//       role: user.role,
//       type: 'refresh',
//     },
//     JWT_SECRET,
//     { expiresIn: String(securityConfig.jwt.refreshExpiresIn) } as SignOptions
//   );

//   return { accessToken, refreshToken };
// };

// // Validation functions
// const validateEmail = (email: string): boolean => {
//   const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   return re.test(email);
// };

// const validatePassword = (password: string): boolean => {
//   return password.length >= 8;
// };

// const validatePhoneNumber = (phone: string): boolean => {
//   const re = /^\+?[1-9]\d{1,14}$/;
//   return re.test(phone);
// };

// export class AuthController {
//   private authService: AuthService;

//   constructor(authService: AuthService) {
//     this.authService = authService;
//   }

//   register = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       console.log('Register request body:', req.body);
//       const response = await this.authService.register(req.body);
//       res.status(201).json({
//         status: 'success',
//         data: response.data
//       });
//     } catch (error) {
//       if (error instanceof AppError) {
//         return res.status(error.statusCode).json({
//           status: 'fail',
//           message: error.message
//         });
//       }
//       next(error);
//     }
//   };

//   login = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       console.log('Login request body:', req.body);
//       const response = await this.authService.login(req.body);
//       res.status(200).json({
//         status: 'success',
//         data: response.data
//       });
//     } catch (error) {
//       if (error instanceof AppError) {
//         return res.status(error.statusCode).json({
//           status: 'fail',
//           message: error.message
//         });
//       }
//       next(error);
//     }
//   };

//   refreshToken = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { refreshToken } = req.body;
//       if (!refreshToken) {
//         throw new AppError('Refresh token is required', 400);
//       }

//       const { accessToken } = await this.authService.refreshToken(refreshToken);
//       res.status(200).json({
//         status: 'success',
//         data: { accessToken }
//       });
//     } catch (error) {
//       if (error instanceof AppError) {
//         return res.status(error.statusCode).json({
//           status: 'fail',
//           message: error.message
//         });
//       }
//       next(error);
//     }
//   };

//   getMe = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const userId = req.user?.id;
//       if (!userId) {
//         throw new AppError('User not authenticated', 401);
//       }

//       const user = await this.authService.getMe(userId);
//       res.status(200).json({
//         status: 'success',
//         data: { user }
//       });
//     } catch (error) {
//       if (error instanceof AppError) {
//         return res.status(error.statusCode).json({
//           status: 'fail',
//           message: error.message
//         });
//       }
//       next(error);
//     }
//   };
// }

// const authService = new AuthService(pool);
// const authController = new AuthController(authService);

// export const register = authController.register;
// export const login = authController.login;
// export const getProfile = (req: Request, res: Response, next: NextFunction) => authController.getMe(req, res, next);

// export const updatePassword = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     // Validate request body
//     const { currentPassword, newPassword } = updatePasswordSchema.parse(req.body);

//     // Get user with current password
//     const result = await pool.query(
//       'SELECT password_hash FROM users WHERE id = $1',
//       [req.user?.id]
//     );

//     if (result.rows.length === 0) {
//       return next(new AppError('User not found', 404));
//     }

//     // Check if current password is correct
//     const isPasswordCorrect = await bcrypt.compare(
//       currentPassword,
//       result.rows[0].password_hash
//     );

//     if (!isPasswordCorrect) {
//       return next(new AppError('Current password is incorrect', 401));
//     }

//     // Hash new password
//     const hashedPassword = await bcrypt.hash(newPassword, securityConfig.bcrypt.saltRounds);

//     // Update password
//     await pool.query(
//       'UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
//       [hashedPassword, req.user?.id]
//     );

//     res.status(200).json({
//       status: 'success',
//       message: 'Password updated successfully',
//     });
//   } catch (error) {
//     if (error instanceof Error) {
//       return next(new AppError(error.message, 400));
//     }
//     next(error);
//   }
// };

// export const registerPrisma = async (req: Request, res: Response) => {
//   try {
//     const { email, password, name } = req.body;

//     // Check if user already exists
//     const existingUser = await prisma.user.findUnique({
//       where: { email },
//     });

//     if (existingUser) {
//       return res.status(400).json({
//         message: 'User already exists',
//       });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create user
//     const user = await prisma.user.create({
//       data: {
//         email,
//         password: hashedPassword,
//         name,
//       },
//     });

//     // Generate JWT token
//     const token = jwt.sign(
//       { userId: user.id },
//       process.env.JWT_SECRET || 'your-secret-key',
//       { expiresIn: '24h' }
//     );

//     res.status(201).json({
//       message: 'User registered successfully',
//       token,
//     });
//   } catch (error) {
//     console.error('Registration error:', error);
//     res.status(500).json({
//       message: 'Error registering user',
//     });
//   }
// };

// export const loginPrisma = async (req: Request, res: Response) => {
//   try {
//     const { email, password } = req.body;

//     // Find user
//     const user = await prisma.user.findUnique({
//       where: { email },
//     });

//     if (!user) {
//       return res.status(401).json({
//         message: 'Invalid credentials',
//       });
//     }

//     // Check password
//     const isValidPassword = await bcrypt.compare(password, user.password);

//     if (!isValidPassword) {
//       return res.status(401).json({
//         message: 'Invalid credentials',
//       });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { userId: user.id },
//       process.env.JWT_SECRET || 'your-secret-key',
//       { expiresIn: '24h' }
//     );

//     res.json({
//       message: 'Login successful',
//       token,
//     });
//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({
//       message: 'Error logging in',
//     });
//   }
// };

// export const getProfilePrisma = async (req: Request, res: Response) => {
//   try {
//     const userId = (req as any).user.userId;

//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//       select: {
//         id: true,
//         email: true,
//         name: true,
//         createdAt: true,
//       },
//     });

//     if (!user) {
//       return res.status(404).json({
//         message: 'User not found',
//       });
//     }

//     res.json({
//       data: {
//         user,
//       },
//     });
//   } catch (error) {
//     console.error('Get profile error:', error);
//     res.status(500).json({
//       message: 'Error fetching profile',
//     });
//   }
// }; 