// import { getPool } from '../config/database';

// const pool = getPool();

// export const userService = {
//   createUser: async (userData: { email: string; password: string; full_name: string }) => {
//     const { email, password, full_name } = userData;
//     const result = await pool.query(
//       'INSERT INTO users (email, password, full_name) VALUES ($1, $2, $3) RETURNING *',
//       [email, password, full_name]
//     );
//     return result.rows[0];
//   },

//   findByEmail: async (email: string) => {
//     const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
//     return result.rows[0];
//   },

//   findById: async (id: string) => {
//     const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
//     return result.rows[0];
//   },

//   updateUser: async (id: string, userData: Partial<{ email: string; password: string; full_name: string }>) => {
//     const keys = Object.keys(userData);
//     const values = Object.values(userData);
//     const setClause = keys.map((key, index) => `${key} = $${index + 2}`).join(', ');
//     const result = await pool.query(
//       `UPDATE users SET ${setClause} WHERE id = $1 RETURNING *`,
//       [id, ...values]
//     );
//     return result.rows[0];
//   }
// }; 