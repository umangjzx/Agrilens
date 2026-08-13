const request = require('supertest');
const app = require('../app');

async function registerAndGetToken() {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Farm Owner', email: 'owner@example.com', password: 'password123',
  });
  return res.body.token;
}

describe('farm routes', () => {
  it('rejects farm access without a token', async () => {
    const res = await request(app).get('/api/farms');
    expect(res.status).toBe(401);
  });

  it('creates and lists a farm for an authenticated user', async () => {
    const token = await registerAndGetToken();

    const create = await request(app)
      .post('/api/farms')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Green Valley', location: 'Coimbatore', sizeAcres: 5, primaryCrop: 'Rice' });
    expect(create.status).toBe(201);
    expect(create.body.farm.name).toBe('Green Valley');

    const list = await request(app).get('/api/farms').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(list.body.farms).toHaveLength(1);
  });

  it('rejects an invalid farm payload', async () => {
    const token = await registerAndGetToken();
    const res = await request(app)
      .post('/api/farms')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: '', location: 'Coimbatore', sizeAcres: -1, primaryCrop: 'Rice' });
    expect(res.status).toBe(400);
  });
});
