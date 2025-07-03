// import { Request, Response, NextFunction } from 'express';
// import { AppError } from '../middleware/errorHandler';
// import pool from '../config/database';

// // Create message
// export const createMessage = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const client = await pool.connect();
//   try {
//     await client.query('BEGIN');

//     const { recipientId } = req.params;
//     const { content } = req.body;

//     // Check if recipient exists
//     const recipientResult = await client.query(
//       'SELECT * FROM users WHERE id = $1',
//       [recipientId]
//     );

//     if (recipientResult.rows.length === 0) {
//       return next(new AppError('Recipient not found', 404));
//     }

//     // Get sender's name
//     const senderResult = await client.query(
//       'SELECT first_name, last_name FROM users WHERE id = $1',
//       [req.user?.id]
//     );

//     if (senderResult.rows.length === 0) {
//       return next(new AppError('Sender not found', 404));
//     }

//     const sender = senderResult.rows[0];

//     // Create message
//     const messageResult = await client.query(
//       `INSERT INTO messages (sender_id, recipient_id, content)
//        VALUES ($1, $2, $3)
//        RETURNING *`,
//       [req.user?.id, recipientId, content]
//     );

//     // Create notification for recipient
//     await client.query(
//       `INSERT INTO notifications (user_id, type, message)
//        VALUES ($1, $2, $3)`,
//       [
//         recipientId,
//         'new_message',
//         `You have a new message from ${sender.first_name} ${sender.last_name}`,
//       ]
//     );

//     await client.query('COMMIT');

//     res.status(201).json({
//       status: 'success',
//       data: {
//         message: messageResult.rows[0],
//       },
//     });
//   } catch (error) {
//     await client.query('ROLLBACK');
//     next(error);
//   } finally {
//     client.release();
//   }
// };

// // Get conversation with user
// export const getConversation = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { recipientId } = req.params;
//     const { page = '1', limit = '20' } = req.query;

//     // Check if recipient exists
//     const recipientResult = await pool.query(
//       'SELECT * FROM users WHERE id = $1',
//       [recipientId]
//     );

//     if (recipientResult.rows.length === 0) {
//       return next(new AppError('Recipient not found', 404));
//     }

//     // Get messages
//     const query = `
//       SELECT m.*, 
//              s.first_name as sender_first_name,
//              s.last_name as sender_last_name,
//              s.avatar as sender_avatar,
//              r.first_name as recipient_first_name,
//              r.last_name as recipient_last_name,
//              r.avatar as recipient_avatar
//       FROM messages m
//       LEFT JOIN users s ON m.sender_id = s.id
//       LEFT JOIN users r ON m.recipient_id = r.id
//       WHERE (m.sender_id = $1 AND m.recipient_id = $2)
//          OR (m.sender_id = $2 AND m.recipient_id = $1)
//       ORDER BY m.created_at DESC
//       LIMIT $3 OFFSET $4
//     `;

//     const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
//     const result = await pool.query(query, [
//       req.user?.id,
//       recipientId,
//       limit,
//       offset,
//     ]);

//     // Get total count for pagination
//     const countQuery = `
//       SELECT COUNT(*)
//       FROM messages
//       WHERE (sender_id = $1 AND recipient_id = $2)
//          OR (sender_id = $2 AND recipient_id = $1)
//     `;
//     const countResult = await pool.query(countQuery, [req.user?.id, recipientId]);
//     const total = parseInt(countResult.rows[0].count);

//     res.status(200).json({
//       status: 'success',
//       data: {
//         messages: result.rows,
//         pagination: {
//           total,
//           page: parseInt(page as string),
//           limit: parseInt(limit as string),
//           pages: Math.ceil(total / parseInt(limit as string)),
//         },
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Get all conversations
// export const getConversations = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { page = '1', limit = '10' } = req.query;

//     // Get latest message from each conversation
//     const query = `
//       WITH latest_messages AS (
//         SELECT DISTINCT ON (
//           CASE 
//             WHEN sender_id = $1 THEN recipient_id
//             ELSE sender_id
//           END
//         )
//           id,
//           sender_id,
//           recipient_id,
//           content,
//           created_at,
//           CASE 
//             WHEN sender_id = $1 THEN recipient_id
//             ELSE sender_id
//           END as other_user_id
//         FROM messages
//         WHERE sender_id = $1 OR recipient_id = $1
//         ORDER BY other_user_id, created_at DESC
//       )
//       SELECT lm.*,
//              u.first_name,
//              u.last_name,
//              u.avatar
//       FROM latest_messages lm
//       LEFT JOIN users u ON lm.other_user_id = u.id
//       ORDER BY lm.created_at DESC
//       LIMIT $2 OFFSET $3
//     `;

//     const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
//     const result = await pool.query(query, [req.user?.id, limit, offset]);

//     // Get total count for pagination
//     const countQuery = `
//       SELECT COUNT(DISTINCT CASE 
//         WHEN sender_id = $1 THEN recipient_id
//         ELSE sender_id
//       END)
//       FROM messages
//       WHERE sender_id = $1 OR recipient_id = $1
//     `;
//     const countResult = await pool.query(countQuery, [req.user?.id]);
//     const total = parseInt(countResult.rows[0].count);

//     res.status(200).json({
//       status: 'success',
//       data: {
//         conversations: result.rows,
//         pagination: {
//           total,
//           page: parseInt(page as string),
//           limit: parseInt(limit as string),
//           pages: Math.ceil(total / parseInt(limit as string)),
//         },
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Mark messages as read
// export const markMessagesAsRead = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { senderId } = req.params;

//     await pool.query(
//       `UPDATE messages
//        SET is_read = true
//        WHERE sender_id = $1 AND recipient_id = $2 AND is_read = false`,
//       [senderId, req.user?.id]
//     );

//     res.status(200).json({
//       status: 'success',
//       message: 'Messages marked as read',
//     });
//   } catch (error) {
//     next(error);
//   }
// }; 