import request from 'supertest';
import app from '../app';

describe('Auth Endpoints', () => {
  const uniqueEmail = `testuser_${Date.now()}@example.com`;
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: uniqueEmail, password: 'testpass', name: 'Test User 1' });
    expect([201, 409]).toContain(res.statusCode);
    if (res.statusCode === 201) {
      expect(res.body).toHaveProperty('id');
      expect(res.body).toHaveProperty('email', uniqueEmail);
    }
  });

  it('should login an existing user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: uniqueEmail, password: 'testpass' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('email', uniqueEmail);
  });
}); 