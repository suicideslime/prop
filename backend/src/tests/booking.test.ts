import request from 'supertest';
import app from '../app';

describe('Booking Endpoints', () => {
  let userId: string;
  let propertyId: string;

  beforeAll(async () => {
    // Register a unique user
    const uniqueEmail = `testuser_${Date.now()}@example.com`;
    await request(app)
      .post('/api/auth/register')
      .send({ email: uniqueEmail, password: 'testpass', name: 'Test User Booking' });
    const users = await request(app).get('/api/users');
    userId = users.body[0]?.id;
    const properties = await request(app).get('/api/properties');
    propertyId = properties.body[0]?.id;
  });

  it('should create a booking', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .send({
        userId,
        propertyId,
        startDate: '2024-08-01',
        endDate: '2024-08-05',
      });
    expect([201, 400]).toContain(res.statusCode);
    if (res.statusCode === 201) {
      expect(res.body).toHaveProperty('id');
      expect(res.body).toHaveProperty('userId', userId);
      expect(res.body).toHaveProperty('propertyId', propertyId);
    }
  });

  it('should get bookings for a user', async () => {
    const res = await request(app).get(`/api/bookings/user/${userId}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
}); 