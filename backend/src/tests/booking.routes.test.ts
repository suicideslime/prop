import request from 'supertest';
import app from '../app';

// Helper to register or login a test user
async function getTestUserToken() {
  const email = `testuser_${Date.now()}@example.com`;
  const password = 'TestPassword123!';
  // Try to register
  let res = await request(app)
    .post('/api/auth/register')
    .send({ email, password, name: 'Test User' });
  if (res.status !== 201) {
    // If already exists, login
    res = await request(app)
      .post('/api/auth/login')
      .send({ email, password });
  }
  return res.body.token;
}

// Helper to create a property
async function createTestProperty(token: string, ownerId: string) {
  // First, get the list of available amenities
  const amenitiesRes = await request(app)
    .get('/api/amenities')
    .set('Authorization', `Bearer ${token}`);
  
  const amenities = amenitiesRes.body.data.amenities;
  const amenityIds = amenities.slice(0, 3).map((a: unknown) => (a as { id: string }).id);

  const res = await request(app)
    .post('/api/properties')
    .set('Authorization', `Bearer ${token}`)
    .send({
      title: 'Test Property',
      description: 'A great place to stay!',
      location: 'Test City',
      price: 100,
      imageUrl: 'https://example.com/image.jpg',
      amenities: amenityIds,
      ownerId,
    });
  
  if (res.status !== 201) {
    throw new Error('Failed to create test property');
  }
  
  return res.body.data.property.id;
}

// You may need to mock authentication and seed the database for a real test suite.
// These are example tests and may need adjustment for your actual setup.

describe('Booking API', () => {
  let accessToken: string;
  let propertyId: string;
  let bookingId: string;
  let testUserId: string;

  beforeAll(async () => {
    accessToken = await getTestUserToken();
    // Fetch user profile to get userId
    const profileRes = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${accessToken}`);
    testUserId = profileRes.body.data.user.id;
    propertyId = await createTestProperty(accessToken, testUserId);
    console.log('Test accessToken:', accessToken);
    console.log('Test propertyId:', propertyId);
  });

  it('should create a booking', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        propertyId,
        checkInDate: '2024-07-01T15:00:00.000Z',
        checkOutDate: '2024-07-05T11:00:00.000Z',
        guests: 2,
      });
    expect(res.status).toBe(201);
    expect(res.body.data.booking).toBeDefined();
    bookingId = res.body.data.booking.id;
  });

  it('should prevent double booking for the same dates', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        propertyId,
        checkInDate: '2024-07-02T15:00:00.000Z',
        checkOutDate: '2024-07-04T11:00:00.000Z',
        guests: 2,
      });
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/not available/i);
  });

  it('should get a booking by ID', async () => {
    const res = await request(app)
      .get(`/api/bookings/${bookingId}`)
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.booking).toBeDefined();
  });

  it('should update booking status', async () => {
    const res = await request(app)
      .patch(`/api/bookings/${bookingId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ status: 'confirmed' });
    expect(res.status).toBe(200);
    expect(res.body.data.booking.status).toBe('confirmed');
  });

  it('should cancel a booking', async () => {
    const res = await request(app)
      .delete(`/api/bookings/${bookingId}`)
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(204);
  });

  it('should require authentication', async () => {
    const res = await request(app)
      .get('/api/bookings');
    expect(res.status).toBe(401);
  });
}); 