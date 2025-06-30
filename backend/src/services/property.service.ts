// import { Property, PropertyCreateRequest } from '../types';
// import { AppError } from '../middleware/errorHandler';
// // import { getPool } from '../config/database';
// import { Pool } from 'pg';

// // const pool = getPool();

// export const propertyService = {
//   createProperty: async (propertyData: Record<string, unknown>) => {
//     const result = await pool.query(
//       'INSERT INTO properties (title, description, price, location, host_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
//       [propertyData.title, propertyData.description, propertyData.price, propertyData.location, propertyData.host_id]
//     );
//     return result.rows[0];
//   },

//   getAllProperties: async (filters: Record<string, unknown>) => {
//     let query = 'SELECT * FROM properties';
//     const values: unknown[] = [];
//     let valueIndex = 1;

//     if (filters.location) {
//       query += ` WHERE location ILIKE $${valueIndex}`;
//       values.push(`%${filters.location}%`);
//       valueIndex++;
//     }

//     if (filters.minPrice) {
//       query += valueIndex === 1 ? ' WHERE' : ' AND';
//       query += ` price >= $${valueIndex}`;
//       values.push(filters.minPrice);
//       valueIndex++;
//     }

//     if (filters.maxPrice) {
//       query += valueIndex === 1 ? ' WHERE' : ' AND';
//       query += ` price <= $${valueIndex}`;
//       values.push(filters.maxPrice);
//       valueIndex++;
//     }

//     const result = await pool.query(query, values);
//     return result.rows;
//   },

//   getPropertyById: async (id: string) => {
//     const result = await pool.query('SELECT * FROM properties WHERE id = $1', [id]);
//     return result.rows[0];
//   },

//   updateProperty: async (id: string, propertyData: Partial<Property>) => {
//     const keys = Object.keys(propertyData);
//     const values = Object.values(propertyData);
//     const setClause = keys.map((key, index) => `${key} = $${index + 2}`).join(', ');
//     const result = await pool.query(
//       `UPDATE properties SET ${setClause} WHERE id = $1 RETURNING *`,
//       [id, ...values]
//     );
//     return result.rows[0];
//   },

//   deleteProperty: async (id: string) => {
//     await pool.query('DELETE FROM properties WHERE id = $1', [id]);
//   }
// };

// export class PropertyService {
//   private pool: Pool;

//   constructor(pool: Pool) {
//     this.pool = pool;
//   }

//   async createProperty(hostId: string, data: PropertyCreateRequest & { images?: string[] }): Promise<Property> {
//     const {
//       title,
//       description,
//       property_type,
//       room_type,
//       max_guests,
//       bedrooms,
//       bathrooms,
//       price_per_night,
//       address,
//       city,
//       state,
//       country,
//       postal_code,
//       latitude,
//       longitude,
//       amenities,
//       images,
//     } = data;

//     const result = await this.pool.query(
//       `INSERT INTO properties (
//         host_id, title, description, property_type, room_type, max_guests, bedrooms, bathrooms, price_per_night, address, city, state, country, postal_code, latitude, longitude
//       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
//       RETURNING *`,
//       [hostId, title, description, property_type, room_type, max_guests, bedrooms, bathrooms, price_per_night, address, city, state, country, postal_code, latitude, longitude]
//     );
//     const property = result.rows[0];

//     // Insert amenities into property_amenities junction table
//     if (amenities && amenities.length > 0) {
//       for (const amenityId of amenities) {
//         await this.pool.query(
//           'INSERT INTO property_amenities (property_id, amenity_id) VALUES ($1, $2)',
//           [property.id, amenityId]
//         );
//       }
//     }

//     // Insert images into property_images table
//     if (images && images.length > 0) {
//       for (let i = 0; i < images.length; i++) {
//         await this.pool.query(
//           'INSERT INTO property_images (property_id, image_url, is_primary) VALUES ($1, $2, $3)',
//           [property.id, images[i], i === 0] // First image is primary
//         );
//       }
//     }

//     return property;
//   }

//   async getPropertyById(id: string): Promise<Property> {
//     const result = await this.pool.query('SELECT * FROM properties WHERE id = $1', [id]);
//     const property = result.rows[0];
//     if (!property) throw new AppError('Property not found', 404);
//     return property;
//   }

//   async listProperties(query: Record<string, unknown> = {}): Promise<{ properties: Property[]; total: number }> {
//     // Filtering
//     const filters = [];
//     const values: unknown[] = [];
//     let idx = 1;
//     if (typeof query.min_price === 'string' || typeof query.min_price === 'number') {
//       filters.push(`price_per_night >= $${idx}`);
//       values.push(query.min_price);
//       idx++;
//     }
//     if (typeof query.max_price === 'string' || typeof query.max_price === 'number') {
//       filters.push(`price_per_night <= $${idx}`);
//       values.push(query.max_price);
//       idx++;
//     }
//     if (typeof query.property_type === 'string') {
//       filters.push(`property_type = $${idx}`);
//       values.push(query.property_type);
//       idx++;
//     }
//     if (typeof query.room_type === 'string') {
//       filters.push(`room_type = $${idx}`);
//       values.push(query.room_type);
//       idx++;
//     }
//     if (typeof query.bedrooms === 'string' || typeof query.bedrooms === 'number') {
//       filters.push(`bedrooms = $${idx}`);
//       values.push(query.bedrooms);
//       idx++;
//     }
//     if (typeof query.bathrooms === 'string' || typeof query.bathrooms === 'number') {
//       filters.push(`bathrooms = $${idx}`);
//       values.push(query.bathrooms);
//       idx++;
//     }
//     if (typeof query.city === 'string') {
//       filters.push(`city ILIKE $${idx}`);
//       values.push(`%${query.city}%`);
//       idx++;
//     }
//     if (typeof query.country === 'string') {
//       filters.push(`country ILIKE $${idx}`);
//       values.push(`%${query.country}%`);
//       idx++;
//     }
//     // Add more filters as needed

//     // Pagination
//     const page = typeof query.page === 'string' && parseInt(query.page) > 0 ? parseInt(query.page) : 1;
//     const limit = typeof query.limit === 'string' && parseInt(query.limit) > 0 ? parseInt(query.limit) : 10;
//     const offset = (page - 1) * limit;

//     // Sorting
//     let sortBy = 'created_at';
//     let sortOrder = 'DESC';
//     if (typeof query.sort_by === 'string' && ['price_per_night', 'created_at'].includes(query.sort_by)) {
//       sortBy = query.sort_by;
//     }
//     if (typeof query.sort_order === 'string' && ['asc', 'desc'].includes(query.sort_order.toLowerCase())) {
//       sortOrder = query.sort_order.toUpperCase();
//     }

//     // Build query
//     const whereClause = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : '';
//     const sql = `SELECT * FROM properties ${whereClause} ORDER BY ${sortBy} ${sortOrder} LIMIT $${idx} OFFSET $${idx + 1}`;
//     const countSql = `SELECT COUNT(*) FROM properties ${whereClause}`;
//     const propertiesResult = await this.pool.query(sql, [...values, limit, offset]);
//     const countResult = await this.pool.query(countSql, values);
//     const total = parseInt(countResult.rows[0].count, 10);
//     return { properties: propertiesResult.rows, total };
//   }

//   async updateProperty(id: string, data: Partial<PropertyCreateRequest>): Promise<Property> {
//     // For simplicity, only update a subset of fields
//     const fields = [];
//     const values = [];
//     let idx = 1;
//     for (const [key, value] of Object.entries(data)) {
//       fields.push(`${key} = $${idx}`);
//       values.push(value);
//       idx++;
//     }
//     if (fields.length === 0) throw new AppError('No fields to update', 400);
//     values.push(id);
//     const result = await this.pool.query(
//       `UPDATE properties SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
//       values
//     );
//     const property = result.rows[0];
//     if (!property) throw new AppError('Property not found', 404);
//     return property;
//   }

//   async deleteProperty(id: string): Promise<void> {
//     const result = await this.pool.query('DELETE FROM properties WHERE id = $1 RETURNING id', [id]);
//     if (result.rowCount === 0) throw new AppError('Property not found', 404);
//   }
// } 