// import { getPool } from '../config/database';
import { Amenity } from '../types';

// const pool = getPool();

// export const amenityService = {
//   createAmenity: async (amenityData: { name: string; description: string }) => {
//     const { name, description } = amenityData;
//     const result = await pool.query(
//       'INSERT INTO amenities (name, description) VALUES ($1, $2) RETURNING *',
//       [name, description]
//     );
//     return result.rows[0];
//   },

//   getAllAmenities: async () => {
//     const result = await pool.query('SELECT * FROM amenities');
//     return result.rows;
//   },

//   getAmenityById: async (id: string) => {
//     const result = await pool.query('SELECT * FROM amenities WHERE id = $1', [id]);
//     return result.rows[0];
//   },

//   updateAmenity: async (id: string, amenityData: Partial<{ name: string; description: string }>) => {
//     const keys = Object.keys(amenityData);
//     const values = Object.values(amenityData);
//     const setClause = keys.map((key, index) => `${key} = $${index + 2}`).join(', ');
//     const result = await pool.query(
//       `UPDATE amenities SET ${setClause} WHERE id = $1 RETURNING *`,
//       [id, ...values]
//     );
//     return result.rows[0];
//   },

//   deleteAmenity: async (id: string) => {
//     await pool.query('DELETE FROM amenities WHERE id = $1', [id]);
//   }
// };

// export class AmenityService {
//   private pool: Pool;

//   constructor(pool: Pool) {
//     this.pool = pool;
//   }

//   async listAmenities(): Promise<Amenity[]> {
//     const result = await this.pool.query('SELECT * FROM amenities ORDER BY name');
//     return result.rows;
//   }

//   async getAmenityById(id: string): Promise<Amenity> {
//     const result = await this.pool.query('SELECT * FROM amenities WHERE id = $1', [id]);
//     return result.rows[0];
//   }

//   async createAmenity(data: { name: string; icon?: string }): Promise<Amenity> {
//     const result = await this.pool.query(
//       'INSERT INTO amenities (name, icon) VALUES ($1, $2) RETURNING *',
//       [data.name, data.icon]
//     );
//     return result.rows[0];
//   }

//   async updateAmenity(id: string, data: { name?: string; icon?: string }): Promise<Amenity> {
//     const fields = [];
//     const values = [];
//     let idx = 1;
//     for (const [key, value] of Object.entries(data)) {
//       if (value !== undefined) {
//         fields.push(`${key} = $${idx}`);
//         values.push(value);
//         idx++;
//       }
//     }
//     if (fields.length === 0) throw new Error('No fields to update');
//     values.push(id);
//     const result = await this.pool.query(
//       `UPDATE amenities SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
//       values
//     );
//     return result.rows[0];
//   }

//   async deleteAmenity(id: string): Promise<void> {
//     await this.pool.query('DELETE FROM amenities WHERE id = $1', [id]);
//   }
// } 