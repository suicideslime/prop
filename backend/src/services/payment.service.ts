// import { getPool } from '../config/database';

// const pool = getPool();

// export const paymentService = {
//   createEscrow: async (escrowData: { booking_id: string; amount: number; status: string }) => {
//     const { booking_id, amount, status } = escrowData;
//     const result = await pool.query(
//       'INSERT INTO payments (booking_id, amount, status) VALUES ($1, $2, $3) RETURNING *',
//       [booking_id, amount, status]
//     );
//     return result.rows[0];
//   },

//   releaseEscrow: async (escrowData: { payment_id: string; status: string }) => {
//     const { payment_id, status } = escrowData;
//     const result = await pool.query(
//       'UPDATE payments SET status = $1 WHERE id = $2 RETURNING *',
//       [status, payment_id]
//     );
//     return result.rows[0];
//   },

//   refundEscrow: async (escrowData: { payment_id: string; status: string }) => {
//     const { payment_id, status } = escrowData;
//     const result = await pool.query(
//       'UPDATE payments SET status = $1 WHERE id = $2 RETURNING *',
//       [status, payment_id]
//     );
//     return result.rows[0];
//   },

//   getPaymentStatus: async (id: string) => {
//     const result = await pool.query('SELECT status FROM payments WHERE id = $1', [id]);
//     return result.rows[0];
//   }
// }; 