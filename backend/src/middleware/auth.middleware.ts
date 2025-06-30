// import { Request, Response, NextFunction } from 'express';
// import jwt, { SignOptions } from 'jsonwebtoken';
// import { AppError } from './errorHandler';
// import { getPool } from '../config/database';
// import { securityConfig } from '../config/security';

// interface JwtPayload {
//   id: string;
//   email: string;
//   role: string;
//   type: 'access' | 'refresh';
//   iat: number;
//   exp: number;
// }

// export const protect = (req: Request, res: Response, next: NextFunction) => {
//   const token = req.headers.authorization?.split(' ')[1];
//   if (!token) {
//     return res.status(401).json({ message: 'Not authorized' });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
//     if (typeof decoded === 'object' && decoded !== null && 'id' in decoded) {
//       const payload = decoded as JwtPayload;
//       req.user = {
//         id: payload.id,
//         email: payload.email,
//         role: payload.role,
//       };
//       return next();
//     } else {
//       return res.status(401).json({ message: 'Not authorized' });
//     }
//   } catch (error) {
//     return res.status(401).json({ message: 'Not authorized' });
//   }
// };

// export const refreshToken = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { refreshToken } = req.body;

//     if (!refreshToken) {
//       return next(new AppError('Refresh token is required', 400));
//     }

//     // Verify refresh token
//     const decoded = jwt.verify(
//       refreshToken,
//       securityConfig.jwt.refreshSecret
//     ) as JwtPayload;

//     // Check if token is a refresh token
//     if (decoded.type !== 'refresh') {
//       return next(new AppError('Invalid token type', 401));
//     }

//     // Check if user still exists
//     const result = await getPool().query(
//       'SELECT id, email, role FROM users WHERE id = $1',
//       [decoded.id]
//     );

//     if (result.rows.length === 0) {
//       return next(
//         new AppError('The user belonging to this token no longer exists', 401)
//       );
//     }

//     // Generate new access token
//     const accessToken = jwt.sign(
//       {
//         id: decoded.id,
//         email: decoded.email,
//         role: decoded.role,
//         type: 'access',
//       },
//       securityConfig.jwt.secret,
//       { expiresIn: String(securityConfig.jwt.expiresIn) } as SignOptions
//     );

//     res.status(200).json({
//       status: 'success',
//       data: { accessToken }
//     });
//   } catch (error) {
//     if (error instanceof jwt.TokenExpiredError) {
//       return next(new AppError('Refresh token expired. Please log in again', 401));
//     }
//     next(new AppError('Invalid refresh token', 401));
//   }
// };

// export const restrictTo = (...roles: string[]) => {
//   return async (req: Request, _res: Response, next: NextFunction) => {
//     try {
//       if (!req.user) {
//         throw new AppError('Not authorized to access this route', 401);
//       }

//       // Get user role from database
//       const result = await getPool().query(
//         'SELECT role FROM users WHERE id = $1',
//         [req.user.id]
//       );

//       const userRole = result.rows[0]?.role;

//       if (!userRole || !roles.includes(userRole)) {
//         throw new AppError('Not authorized to access this route', 403);
//       }

//       next();
//     } catch (error) {
//       next(error);
//     }
//   };
// }; 