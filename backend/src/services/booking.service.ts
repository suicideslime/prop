// import { Booking, BookingCreateRequest } from '../types';
// import { AppError } from '../middleware/errorHandler';
// import { getPool } from '../config/database';

// const pool = getPool();

// export const bookingService = {
//   createBooking: async (bookingData: Record<string, unknown>) => {
//     const result = await pool.query(
//       'INSERT INTO bookings (property_id, guest_id, check_in, check_out, total_price) VALUES ($1, $2, $3, $4, $5) RETURNING *',
//       [bookingData.property_id, bookingData.guest_id, bookingData.check_in, bookingData.check_out, bookingData.total_price]
//     );
//     return result.rows[0];
//   },

//   getAllBookings: async (filters: Record<string, unknown>) => {
//     let query = 'SELECT * FROM bookings';
//     const values: unknown[] = [];
//     let valueIndex = 1;

//     if (filters.guest_id) {
//       query += ` WHERE guest_id = $${valueIndex}`;
//       values.push(filters.guest_id);
//       valueIndex++;
//     }

//     if (filters.property_id) {
//       query += valueIndex === 1 ? ' WHERE' : ' AND';
//       query += ` property_id = $${valueIndex}`;
//       values.push(filters.property_id);
//       valueIndex++;
//     }

//     const result = await pool.query(query, values);
//     return result.rows;
//   },

//   getBookingById: async (id: string) => {
//     const result = await pool.query('SELECT * FROM bookings WHERE id = $1', [id]);
//     return result.rows[0];
//   },

//   updateBooking: async (id: string, bookingData: Partial<Booking>) => {
//     const keys = Object.keys(bookingData);
//     const values = Object.values(bookingData);
//     const setClause = keys.map((key, index) => `${key} = $${index + 2}`).join(', ');
//     const result = await pool.query(
//       `UPDATE bookings SET ${setClause} WHERE id = $1 RETURNING *`,
//       [id, ...values]
//     );
//     return result.rows[0];
//   },

//   deleteBooking: async (id: string) => {
//     await pool.query('DELETE FROM bookings WHERE id = $1', [id]);
//   }
// };

// export default class BookingService {
//   private pool: Pool;

//   constructor() {
//     this.pool = getPool();
//   }

//   async checkAvailability(propertyId: string, checkIn: string, checkOut: string): Promise<boolean> {
//     const result = await this.pool.query(
//       `SELECT 1 FROM bookings WHERE property_id = $1 AND status IN ('pending', 'confirmed')
//        AND (check_in_date, check_out_date) OVERLAPS ($2::date, $3::date)`,
//       [propertyId, checkIn, checkOut]
//     );
//     return result.rowCount === 0;
//   }

//   async createBooking(guestId: string, data: BookingCreateRequest): Promise<Booking> {
//     const { property_id, check_in_date, check_out_date, guests } = data;
//     // Check availability
//     const available = await this.checkAvailability(property_id, check_in_date, check_out_date);
//     if (!available) throw new AppError('Property not available for selected dates', 400);
//     // Calculate total price (fetch property price)
//     const propertyResult = await this.pool.query('SELECT price_per_night FROM properties WHERE id = $1', [property_id]);
//     if (propertyResult.rowCount === 0) throw new AppError('Property not found', 404);
//     const pricePerNight = parseFloat(propertyResult.rows[0].price_per_night);
//     const nights = (new Date(check_out_date).getTime() - new Date(check_in_date).getTime()) / (1000 * 60 * 60 * 24);
//     const totalPrice = pricePerNight * nights;
//     // Create booking
//     const result = await this.pool.query(
//       `INSERT INTO bookings (property_id, guest_id, check_in_date, check_out_date, total_price, status)
//        VALUES ($1, $2, $3, $4, $5, 'pending') RETURNING *`,
//       [property_id, guestId, check_in_date, check_out_date, totalPrice]
//     );
//     return result.rows[0];
//   }

//   async getBookingById(id: string): Promise<Booking> {
//     const result = await this.pool.query('SELECT * FROM bookings WHERE id = $1', [id]);
//     const booking = result.rows[0];
//     if (!booking) throw new AppError('Booking not found', 404);
//     return booking;
//   }

//   async listBookings(query: Record<string, unknown> = {}): Promise<Booking[]> {
//     // Optionally filter by guest_id, property_id, status, date range
//     const filters: string[] = [];
//     const values: unknown[] = [];
//     let idx = 1;
//     if (query.guest_id) { filters.push(`guest_id = $${idx}`); values.push(query.guest_id); idx++; }
//     if (query.property_id) { filters.push(`property_id = $${idx}`); values.push(query.property_id); idx++; }
//     if (query.status) { filters.push(`status = $${idx}`); values.push(query.status); idx++; }
//     // Add more filters as needed
//     const whereClause = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : '';
//     const sql = `SELECT * FROM bookings ${whereClause} ORDER BY created_at DESC`;
//     const result = await this.pool.query(sql, values);
//     return result.rows;
//   }

//   async updateBooking(id: string, data: Partial<Booking>): Promise<Booking> {
//     const fields: string[] = [];
//     const values: unknown[] = [];
//     let idx = 1;
//     for (const [key, value] of Object.entries(data)) {
//       fields.push(`${key} = $${idx}`);
//       values.push(value);
//       idx++;
//     }
//     if (fields.length === 0) throw new AppError('No fields to update', 400);
//     values.push(id);
//     const result = await this.pool.query(
//       `UPDATE bookings SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
//       values
//     );
//     const booking = result.rows[0];
//     if (!booking) throw new AppError('Booking not found', 404);
//     return booking;
//   }

//   async cancelBooking(id: string, guestId: string): Promise<void> {
//     const result = await this.pool.query(
//       `UPDATE bookings SET status = 'cancelled' WHERE id = $1 AND guest_id = $2 RETURNING *`,
//       [id, guestId]
//     );
//     if (result.rowCount === 0) throw new AppError('Booking not found or not authorized', 404);
//   }
// } 