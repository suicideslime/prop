import request from 'supertest';
import app from '../app';

describe('Property Endpoints', () => {
  it('should get all properties', async () => {
    const res = await request(app).get('/api/properties');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should get a property by ID', async () => {
    // First, get all properties to find a valid ID
    const all = await request(app).get('/api/properties');
    const id = all.body[0]?.id;
    if (!id) return;
    const res = await request(app).get(`/api/properties/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id', id);
  });
}); 