# Propitious Backend

Backend for the Propitious accommodation booking platform.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- AWS S3
- Zod Validation

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example` and fill in your environment variables.

3. Run database migrations:
   ```bash
   npm run migrate
   ```

4. Seed the database (optional):
   ```bash
   npm run seed
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Users
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change user password

### Properties
- `POST /api/properties` - Create a new property
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property by ID
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### Amenities
- `POST /api/amenities` - Create a new amenity
- `GET /api/amenities` - Get all amenities
- `GET /api/amenities/:id` - Get amenity by ID
- `PUT /api/amenities/:id` - Update amenity
- `DELETE /api/amenities/:id` - Delete amenity

### Reviews
- `POST /api/reviews` - Create a new review
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/:id` - Get review by ID
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Payments
- `POST /api/payments/escrow` - Create escrow payment
- `POST /api/payments/release` - Release escrow payment
- `POST /api/payments/refund` - Refund escrow payment
- `GET /api/payments/status/:id` - Get payment status

## Testing

Run tests:
```bash
npm test
```

## License

MIT 