import { getPool } from '../../config/database';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

const pool = getPool();

const seed = async () => {
  try {
    // Seed users
    const hashedPassword = await bcrypt.hash('password123', 10);
    const userId = uuidv4();
    const userResult = await pool.query(
      'INSERT INTO users (id, email, password, full_name) VALUES ($1, $2, $3, $4) RETURNING id',
      [userId, 'admin@example.com', hashedPassword, 'Admin User']
    );
    const userIdFromDB = userResult.rows[0].id;

    // Seed properties
    const propertyResult = await pool.query(
      'INSERT INTO properties (title, description, price, location, host_id) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      ['Luxury Villa', 'Beautiful villa with ocean view', 500, 'Miami, FL', userIdFromDB]
    );
    const propertyId = propertyResult.rows[0].id;

    // Seed amenities
    const amenities = [
      { name: 'WiFi', description: 'High-speed internet' },
      { name: 'Pool', description: 'Swimming pool' },
      { name: 'Kitchen', description: 'Fully equipped kitchen' }
    ];

    for (const amenity of amenities) {
      const amenityResult = await pool.query(
        'INSERT INTO amenities (name, description) VALUES ($1, $2) RETURNING id',
        [amenity.name, amenity.description]
      );
      const amenityId = amenityResult.rows[0].id;

      // Link amenity to property
      await pool.query(
        'INSERT INTO property_amenities (property_id, amenity_id) VALUES ($1, $2)',
        [propertyId, amenityId]
      );
    }

    console.log('Seed completed successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    pool.end();
  }
};

seed(); 