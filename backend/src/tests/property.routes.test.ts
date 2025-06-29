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
  const accessToken = res.body.token;
  // Fetch user profile to get userId
  const profileRes = await request(app)
    .get('/api/users/me')
    .set('Authorization', `Bearer ${accessToken}`);
  console.log('DEBUG /api/users/me response:', profileRes.body);
  const userId = profileRes.body.data.user.id;
  return { accessToken, email, password, userId };
}

// Helper to get amenities
async function getAmenityIds(token: string) {
  const res = await request(app)
    .get('/api/amenities')
    .set('Authorization', `Bearer ${token}`);
  return res.body.data.amenities.map((a: unknown) => (a as { id: string }).id);
}

describe('Property CRUD API', () => {
  let accessToken: string;
  let propertyId: string;
  let amenityIds: string[];
  let testUserId: string | undefined;

  beforeAll(async () => {
    const login = await registerAndLogin();
    accessToken = login.accessToken;
    amenityIds = await getAmenityIds(accessToken);
    testUserId = login.userId;
  });

  it('should create a property', async () => {
    const res = await request(app)
      .post('/api/properties')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        title: 'Test Property',
        description: 'A test property',
        location: 'Test City',
        price: 100,
        imageUrl: 'https://example.com/image.jpg',
        amenities: amenityIds,
        ownerId: testUserId,
      });
    expect(res.status).toBe(201);
    expect(res.body.data.property).toBeDefined();
    propertyId = res.body.data.property.id;
  });

  it('should update the property', async () => {
    const res = await request(app)
      .patch(`/api/properties/${propertyId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ title: 'Updated Property', price: 150 });
    expect(res.status).toBe(200);
    expect(res.body.data.property.title).toBe('Updated Property');
    expect(res.body.data.property.price).toBe(150);
  });

  it('should list properties with filters', async () => {
    const res = await request(app)
      .get('/api/properties?city=Testville&min_price=100&max_price=200')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data.properties)).toBe(true);
    expect(res.body.data.properties.length).toBeGreaterThan(0);
  });

  it('should delete the property', async () => {
    const res = await request(app)
      .delete(`/api/properties/${propertyId}`)
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(204);
  });

  it('should not allow unauthenticated property creation', async () => {
    const res = await request(app)
      .post('/api/properties')
      .send({ title: 'No Auth Property' });
    expect(res.status).toBe(401);
  });
}); 