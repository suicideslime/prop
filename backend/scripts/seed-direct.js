"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const uuid_1 = require("uuid");
const client = new pg_1.Client({ connectionString: process.env.DATABASE_URL });
function seed() {
    return __awaiter(this, void 0, void 0, function* () {
        yield client.connect();
        yield client.query('SET search_path TO public');
        const dbRes = yield client.query('SELECT current_database() as db, current_schema() as schema');
        console.log('Connected to DB:', dbRes.rows[0].db, 'Schema:', dbRes.rows[0].schema);
        const tables = yield client.query(`SELECT table_schema, table_name FROM information_schema.tables WHERE table_type = 'BASE TABLE' AND table_schema NOT IN ('pg_catalog', 'information_schema') ORDER BY table_schema, table_name`);
        console.log('Tables visible to this connection:');
        for (const row of tables.rows) {
            console.log(`- ${row.table_schema}.${row.table_name}`);
        }
        // Clear tables
        yield client.query('DELETE FROM bookings');
        yield client.query('DELETE FROM property_amenities');
        yield client.query('DELETE FROM property_images');
        yield client.query('DELETE FROM properties');
        yield client.query('DELETE FROM amenities');
        yield client.query('DELETE FROM users');
        // Create users
        const password = yield bcryptjs_1.default.hash('Password123!', 10);
        const adminId = (0, uuid_1.v4)();
        const hostId = (0, uuid_1.v4)();
        const guestId = (0, uuid_1.v4)();
        yield client.query(`INSERT INTO users (id, email, password_hash, first_name, last_name, role, is_verified)
     VALUES ($1, 'admin@example.com', $4, 'Admin', 'User', 'admin', true),
            ($2, 'host@example.com', $4, 'Host', 'User', 'host', true),
            ($3, 'guest@example.com', $4, 'Guest', 'User', 'user', true)`, [adminId, hostId, guestId, password]);
        // Create amenities
        const amenityNames = [
            'WiFi', 'Air Conditioning', 'Kitchen', 'TV', 'Washer',
            'Dryer', 'Parking', 'Pool', 'Gym', 'Elevator'
        ];
        const amenityIds = [];
        for (const name of amenityNames) {
            const id = (0, uuid_1.v4)();
            amenityIds.push(id);
            yield client.query('INSERT INTO amenities (id, name, icon) VALUES ($1, $2, $3)', [id, name, name.toLowerCase().replace(/\s/g, '_')]);
        }
        // Create a property for the host
        const propertyId = (0, uuid_1.v4)();
        yield client.query(`INSERT INTO properties (
      id, host_id, title, description, property_type, room_type, max_guests, bedrooms, bathrooms, price_per_night, address, city, state, country, postal_code
    ) VALUES (
      $1, $2, 'Sample Property', 'A lovely place to stay', 'apartment', 'entire', 4, 2, 2, 150, '123 Main St', 'Testville', 'TS', 'Testland', '12345'
    )`, [propertyId, hostId]);
        // Link amenities to property
        for (const amenityId of amenityIds.slice(0, 3)) {
            yield client.query('INSERT INTO property_amenities (property_id, amenity_id) VALUES ($1, $2)', [propertyId, amenityId]);
        }
        console.log('Seed data inserted successfully!');
        yield client.end();
    });
}
seed().catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
});
