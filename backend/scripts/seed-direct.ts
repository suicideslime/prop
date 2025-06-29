import { Client } from 'pg';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const client = new Client({ connectionString: process.env.DATABASE_URL });

async function seed() {
  await client.connect();
  await client.query('SET search_path TO public');
  const dbRes = await client.query('SELECT current_database() as db, current_schema() as schema');
  console.log('Connected to DB:', dbRes.rows[0].db, 'Schema:', dbRes.rows[0].schema);
  const tables = await client.query(`SELECT table_schema, table_name FROM information_schema.tables WHERE table_type = 'BASE TABLE' AND table_schema NOT IN ('pg_catalog', 'information_schema') ORDER BY table_schema, table_name`);
  console.log('Tables visible to this connection:');
  for (const row of tables.rows) {
    console.log(`- ${row.table_schema}.${row.table_name}`);
  }

  // Clear tables
  await client.query('DELETE FROM bookings');
  await client.query('DELETE FROM property_amenities');
  await client.query('DELETE FROM property_images');
  await client.query('DELETE FROM properties');
  await client.query('DELETE FROM amenities');
  await client.query('DELETE FROM users');

  // Create users
  const password = await bcrypt.hash('Password123!', 10);
  const adminId = uuidv4();
  const hostId = uuidv4();
  const guestId = uuidv4();
  await client.query(
    `INSERT INTO users (id, email, password_hash, first_name, last_name, role, is_verified)
     VALUES ($1, 'admin@example.com', $4, 'Admin', 'User', 'admin', true),
            ($2, 'host@example.com', $4, 'Host', 'User', 'host', true),
            ($3, 'guest@example.com', $4, 'Guest', 'User', 'user', true)`,
    [adminId, hostId, guestId, password]
  );

  // Create amenities
  const amenityNames = [
    'WiFi', 'Air Conditioning', 'Kitchen', 'TV', 'Washer',
    'Dryer', 'Parking', 'Pool', 'Gym', 'Elevator'
  ];
  const amenityIds: string[] = [];
  for (const name of amenityNames) {
    const id = uuidv4();
    amenityIds.push(id);
    await client.query(
      'INSERT INTO amenities (id, name, icon) VALUES ($1, $2, $3)',
      [id, name, name.toLowerCase().replace(/\s/g, '_')]
    );
  }

  // Create a property for the host
  const propertyId = uuidv4();
  await client.query(
    `INSERT INTO properties (
      id, host_id, title, description, property_type, room_type, max_guests, bedrooms, bathrooms, price_per_night, address, city, state, country, postal_code
    ) VALUES (
      $1, $2, 'Sample Property', 'A lovely place to stay', 'apartment', 'entire', 4, 2, 2, 150, '123 Main St', 'Testville', 'TS', 'Testland', '12345'
    )`,
    [propertyId, hostId]
  );
  // Link amenities to property
  for (const amenityId of amenityIds.slice(0, 3)) {
    await client.query(
      'INSERT INTO property_amenities (property_id, amenity_id) VALUES ($1, $2)',
      [propertyId, amenityId]
    );
  }

  console.log('Seed data inserted successfully!');
  await client.end();
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
}); 