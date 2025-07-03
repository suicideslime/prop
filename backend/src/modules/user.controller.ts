// import { Request, Response, NextFunction } from 'express';
// import { AppError } from '../middleware/errorHandler';
// import { getPool } from '../config/database';
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
// import { userService } from '../services/user.service';

// // Get user profile
// export const getProfile = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   if (!req.user) {
//     return res.status(401).json({ message: 'Not authenticated' });
//   }
//   try {
//     const result = await getPool().query(
//       `SELECT id, email, first_name, last_name, phone_number, 
//               address, bio, avatar, role, created_at, updated_at
//        FROM users
//        WHERE id = $1`,
//       [req.user.id]
//     );

//     if (result.rows.length === 0) {
//       return next(new AppError('User not found', 404));
//     }

//     return res.status(200).json({
//       status: 'success',
//       data: {
//         user: result.rows[0],
//       },
//     });
//   } catch (error: unknown) {
//     return next(error);
//   }
// };
// // 
// // Update user profile
// export const updateProfile = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   if (!req.user) {
//     return res.status(401).json({ message: 'Not authenticated' });
//   }
//   try {
//     const { firstName, lastName, phoneNumber, address, bio, avatar } = req.body.body;

//     const result = await getPool().query(
//       `UPDATE users
//        SET first_name = COALESCE($1, first_name),
//            last_name = COALESCE($2, last_name),
//            phone_number = COALESCE($3, phone_number),
//            address = COALESCE($4, address),
//            bio = COALESCE($5, bio),
//            avatar = COALESCE($6, avatar),
//            updated_at = CURRENT_TIMESTAMP
//        WHERE id = $7
//        RETURNING id, email, first_name, last_name, phone_number, 
//                  address, bio, avatar, role, created_at, updated_at`,
//       [firstName, lastName, phoneNumber, address, bio, avatar, req.user.id]
//     );

//     if (result.rows.length === 0) {
//       return next(new AppError('User not found', 404));
//     }

//     return res.status(200).json({
//       status: 'success',
//       data: {
//         user: result.rows[0],
//       },
//     });
//   } catch (error: unknown) {
//     return next(error);
//   }
// };

// // Update password
// export const updatePassword = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { currentPassword, newPassword } = req.body.body;

//     // Get user with current password
//     const result = await getPool().query(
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
//     const hashedPassword = await bcrypt.hash(newPassword, 12);

//     // Update password
//     await getPool().query(
//       'UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
//       [hashedPassword, req.user?.id]
//     );

//     return res.status(200).json({
//       status: 'success',
//       message: 'Password updated successfully',
//     });
//   } catch (error: unknown) {
//     return next(error);
//   }
// };

// // Get all users (admin only)
// export const getAllUsers = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { search, role, page = '1', limit = '10' } = req.query;

//     let query = `
//       SELECT id, email, first_name, last_name, phone_number, 
//              address, bio, avatar, role, created_at, updated_at
//       FROM users
//       WHERE 1=1
//     `;
//     const values: unknown[] = [];
//     let valueIndex = 1;

//     if (search) {
//       query += ` AND (
//         first_name ILIKE $${valueIndex} OR
//         last_name ILIKE $${valueIndex} OR
//         email ILIKE $${valueIndex}
//       )`;
//       values.push(`%${search}%`);
//       valueIndex++;
//     }

//     if (role) {
//       query += ` AND role = $${valueIndex}`;
//       values.push(role);
//       valueIndex++;
//     }

//     // Add sorting
//     query += ' ORDER BY created_at DESC';

//     // Add pagination
//     const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
//     query += ` LIMIT $${valueIndex} OFFSET $${valueIndex + 1}`;
//     values.push(limit, offset);

//     const result = await getPool().query(query, values);

//     // Get total count for pagination
//     const countQuery = query.split('ORDER BY')[0].replace('SELECT id, email,', 'SELECT COUNT(*)');
//     const countResult = await getPool().query(countQuery, values.slice(0, -2));
//     const total = parseInt(countResult.rows[0].count);

//     res.status(200).json({
//       status: 'success',
//       data: {
//         users: result.rows,
//         pagination: {
//           total,
//           page: parseInt(page as string),
//           limit: parseInt(limit as string),
//           pages: Math.ceil(total / parseInt(limit as string)),
//         },
//       },
//     });
//     return;
//   } catch (error: unknown) {
//     return next(error);
//   }
// };

// export const userController = {
//   register: async (req: Request, res: Response) => {
//     const { email, password, full_name } = req.body;
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await userService.createUser({ email, password: hashedPassword, full_name });
//     return res.status(201).json(user);
//   },

//   login: async (req: Request, res: Response) => {
//     const { email, password } = req.body;
//     const user = await userService.findByEmail(email);
//     if (!user || !(await bcrypt.compare(password, user.password))) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }
//     const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
//     return res.json({ token });
//   },

//   getProfile: async (req: Request, res: Response) => {
//     if (!req.user) {
//       return res.status(401).json({ message: 'Not authenticated' });
//     }
//     const user = await userService.findById(req.user.id);
//     return res.json(user);
//   },

//   updateProfile: async (req: Request, res: Response) => {
//     if (!req.user) {
//       return res.status(401).json({ message: 'Not authenticated' });
//     }
//     const updatedUser = await userService.updateUser(req.user.id, req.body);
//     return res.json(updatedUser);
//   },

//   changePassword: async (req: Request, res: Response) => {
//     if (!req.user) {
//       return res.status(401).json({ message: 'Not authenticated' });
//     }
//     const { currentPassword, newPassword } = req.body;
//     const user = await userService.findById(req.user.id);
//     if (!(await bcrypt.compare(currentPassword, user.password))) {
//       return res.status(401).json({ message: 'Invalid current password' });
//     }
//     const hashedPassword = await bcrypt.hash(newPassword, 10);
//     await userService.updateUser(req.user.id, { password: hashedPassword });
//     return res.json({ message: 'Password updated successfully' });
//   }
// }; 