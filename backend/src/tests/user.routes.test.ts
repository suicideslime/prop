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

describe('User Profile API', () => {
  let accessToken: string;
  let email: string;
  let password: string;

  beforeAll(async () => {
    const login = await registerAndLogin();
    accessToken = login.accessToken;
    email = login.email;
    password = login.password;
  });

  it('should fetch the current user profile', async () => {
    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.user).toBeDefined();
  });

  it('should update the user profile', async () => {
    const res = await request(app)
      .patch('/api/users/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ firstName: 'Updated', lastName: 'User', phoneNumber: '+1987654321' });
    expect(res.status).toBe(200);
    expect(res.body.data.user.firstName).toBe('Updated');
    expect(res.body.data.user.phoneNumber).toBe('+1987654321');
  });

  it('should update the user password', async () => {
    const res = await request(app)
      .patch('/api/users/password')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ currentPassword: password, newPassword: 'NewPassword123!', confirmPassword: 'NewPassword123!' });
    expect(res.status).toBe(200);
    expect(res.body.message).toMatch(/password updated/i);
  });

  it('should not update password with wrong current password', async () => {
    const res = await request(app)
      .patch('/api/users/password')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ currentPassword: 'WrongPassword!', newPassword: 'AnotherPassword123!', confirmPassword: 'AnotherPassword123!' });
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/current password is incorrect/i);
  });

  it('should not allow unauthenticated access', async () => {
    const res = await request(app)
      .get('/api/users/profile');
    expect(res.status).toBe(401);
  });
}); 