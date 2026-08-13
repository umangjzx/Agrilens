const request = require('supertest');
const app = require('../app');

describe('auth flow', () => {
  const credentials = { name: 'Test Farmer', email: 'farmer@example.com', password: 'password123' };

  it('registers a new user and returns a token', async () => {
    const res = await request(app).post('/api/auth/register').send(credentials);
    expect(res.status).toBe(201);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.email).toBe(credentials.email);
    expect(res.body.user.password).toBeUndefined();
  });

  it('rejects registering the same email twice', async () => {
    await request(app).post('/api/auth/register').send(credentials);
    const res = await request(app).post('/api/auth/register').send(credentials);
    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/already exists/i);
  });

  it('logs in with correct credentials and rejects incorrect ones', async () => {
    await request(app).post('/api/auth/register').send(credentials);

    const good = await request(app).post('/api/auth/login').send({ email: credentials.email, password: credentials.password });
    expect(good.status).toBe(200);
    expect(good.body.token).toBeTruthy();

    const bad = await request(app).post('/api/auth/login').send({ email: credentials.email, password: 'wrongpassword' });
    expect(bad.status).toBe(401);
    expect(bad.body.message).not.toMatch(/mongo|bcrypt|stack/i);
  });

  it('returns the current user for /me with a valid token, and rejects without one', async () => {
    const register = await request(app).post('/api/auth/register').send(credentials);
    const token = register.body.token;

    const authed = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
    expect(authed.status).toBe(200);
    expect(authed.body.user.email).toBe(credentials.email);

    const unauthed = await request(app).get('/api/auth/me');
    expect(unauthed.status).toBe(401);
  });

  it('rejects registration with an invalid email or short password', async () => {
    const res = await request(app).post('/api/auth/register').send({ name: 'X', email: 'not-an-email', password: '123' });
    expect(res.status).toBe(400);
  });
});
