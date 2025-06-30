// import bcrypt from 'bcryptjs';
// import jwt, { SignOptions } from 'jsonwebtoken';
// import { Pool } from 'pg';
// import { AppError } from '../middleware/errorHandler';
// import { RegisterRequest, LoginRequest, AuthResponse, User } from '../types';
// import env from '../utils/env';

// export class AuthService {
//   private pool: Pool;

//   constructor(pool: Pool) {
//     this.pool = pool;
//   }

//   async register(data: RegisterRequest): Promise<AuthResponse> {
//     console.log('Register data:', data);
//     const { email, password, full_name, role } = data;

//     // Check if user already exists
//     const existingUser = await this.pool.query(
//       'SELECT id FROM users WHERE email = $1',
//       [email]
//     );

//     if (existingUser.rows.length > 0) {
//       throw new AppError('Email already registered', 400);
//     }

//     // Hash password
//     const salt = await bcrypt.genSalt(10);
//     const passwordHash = await bcrypt.hash(password, salt);

//     // Create user
//     const result = await this.pool.query(
//       `INSERT INTO users (
//         id, email, password, full_name, role
//       ) VALUES (gen_random_uuid(), $1, $2, $3, $4) RETURNING *`,
//       [email, passwordHash, full_name, role]
//     );

//     const user = result.rows[0];

//     // Generate tokens
//     const tokens = this.generateTokens(user.id);

//     return {
//       status: 'success',
//       data: {
//         user: this.sanitizeUser(user),
//         tokens,
//       },
//     };
//   }

//   async login(data: LoginRequest): Promise<AuthResponse> {
//     console.log('Login data:', data);
//     const { email, password } = data;

//     // Find user
//     const result = await this.pool.query(
//       'SELECT * FROM users WHERE email = $1',
//       [email]
//     );

//     const user = result.rows[0];

//     if (!user) {
//       throw new AppError('Invalid email or password', 401);
//     }

//     // Verify password
//     const isValidPassword = await bcrypt.compare(password, user.password);

//     if (!isValidPassword) {
//       throw new AppError('Invalid email or password', 401);
//     }

//     // Generate tokens
//     const tokens = this.generateTokens(user.id);

//     return {
//       status: 'success',
//       data: {
//         user: this.sanitizeUser(user),
//         tokens,
//       },
//     };
//   }

//   async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
//     try {
//       const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { id: string };

//       // Check if user exists
//       const result = await this.pool.query(
//         'SELECT id FROM users WHERE id = $1',
//         [decoded.id]
//       );

//       if (result.rows.length === 0) {
//         throw new AppError('Invalid refresh token', 401);
//       }

//       // Generate new access token
//       const accessToken = jwt.sign(
//         { id: decoded.id },
//         env.JWT_SECRET,
//         { expiresIn: env.JWT_EXPIRES_IN } as SignOptions
//       );

//       return { accessToken };
//     } catch (error) {
//       throw new AppError('Invalid refresh token', 401);
//     }
//   }

//   async getMe(userId: string): Promise<Omit<User, 'password'>> {
//     const result = await this.pool.query(
//       'SELECT * FROM users WHERE id = $1',
//       [userId]
//     );

//     const user = result.rows[0];

//     if (!user) {
//       throw new AppError('User not found', 404);
//     }

//     return this.sanitizeUser(user);
//   }

//   private generateTokens(userId: string) {
//     const accessToken = jwt.sign(
//       { id: userId },
//       env.JWT_SECRET,
//       { expiresIn: env.JWT_EXPIRES_IN } as SignOptions
//     );

//     const refreshToken = jwt.sign(
//       { id: userId },
//       env.JWT_REFRESH_SECRET,
//       { expiresIn: env.JWT_REFRESH_EXPIRES_IN } as SignOptions
//     );

//     return { accessToken, refreshToken };
//   }

//   private sanitizeUser(user: any): any {
//     const { password, ...sanitizedUser } = user;
//     return sanitizedUser;
//   }
// } 