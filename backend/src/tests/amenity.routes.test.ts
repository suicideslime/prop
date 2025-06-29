import request from 'supertest';
import app from '../app';

// Helper to register or login a test user
async function registerAndLogin() {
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
  return { accessToken: res.body.token, email, password };
}

describe('Amenity API', () => {
  let accessToken: string;
  let amenityId: string;

  beforeAll(async () => {
    const login = await registerAndLogin();
    accessToken = login.accessToken;
  });

  it('should list amenities', async () => {
    const res = await request(app)
      .get('/api/amenities')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.amenities).toBeDefined();
    expect(Array.isArray(res.body.data.amenities)).toBe(true);
  });

  it('should create an amenity', async () => {
    const res = await request(app)
      .post('/api/amenities')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Test Amenity', icon: 'test-icon' });
    expect(res.status).toBe(201);
    expect(res.body.data.amenity).toBeDefined();
    expect(res.body.data.amenity.name).toBe('Test Amenity');
    amenityId = res.body.data.amenity.id;
  });

  it('should update an amenity', async () => {
    const res = await request(app)
      .patch(`/api/amenities/${amenityId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Updated Amenity', icon: 'updated-icon' });
    expect(res.status).toBe(200);
    expect(res.body.data.amenity).toBeDefined();
    expect(res.body.data.amenity.name).toBe('Updated Amenity');
  });

  it('should delete an amenity', async () => {
    const res = await request(app)
      .delete(`/api/amenities/${amenityId}`)
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(204);
  });

  it('should not allow unauthenticated amenity creation', async () => {
    const res = await request(app)
      .post('/api/amenities')
      .send({ name: 'No Auth Amenity' });
    expect(res.status).toBe(401);
  });
}); 