// import { getPool } from '../config/database';

// const pool = getPool();

// export const reviewService = {
//   createReview: async (reviewData: Record<string, unknown>) => {
//     const { property_id, user_id, rating, comment } = reviewData;
//     const result = await pool.query(
//       'INSERT INTO reviews (property_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
//       [property_id, user_id, rating, comment]
//     );
//     return result.rows[0];
//   },

//   getAllReviews: async (filters: Record<string, unknown>) => {
//     let query = 'SELECT * FROM reviews';
//     const values: unknown[] = [];
//     let valueIndex = 1;

//     if (filters.property_id) {
//       query += ` WHERE property_id = $${valueIndex}`;
//       values.push(filters.property_id);
//       valueIndex++;
//     }

//     if (filters.user_id) {
//       query += valueIndex === 1 ? ' WHERE' : ' AND';
//       query += ` user_id = $${valueIndex}`;
//       values.push(filters.user_id);
//       valueIndex++;
//     }

//     const result = await pool.query(query, values);
//     return result.rows;
//   },

//   getReviewById: async (id: string) => {
//     const result = await pool.query('SELECT * FROM reviews WHERE id = $1', [id]);
//     return result.rows[0];
//   },

//   updateReview: async (id: string, reviewData: Partial<{ rating: number; comment: string }>) => {
//     const keys = Object.keys(reviewData);
//     const values = Object.values(reviewData);
//     const setClause = keys.map((key, index) => `${key} = $${index + 2}`).join(', ');
//     const result = await pool.query(
//       `UPDATE reviews SET ${setClause} WHERE id = $1 RETURNING *`,
//       [id, ...values]
//     );
//     return result.rows[0];
//   },

//   deleteReview: async (id: string) => {
//     await pool.query('DELETE FROM reviews WHERE id = $1', [id]);
//   }
// }; 