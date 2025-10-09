import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { createTestApp } from './utils/test-app';

describe('Auth E2E', () => {
  let app: INestApplication;
  beforeAll(async () => (app = await createTestApp()));
  afterAll(async () => app.close());

  it('register → login → me', async () => {
    const email = `gabriel${Date.now()}@teste.com`;
    const reg = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ name: 'Gabriel', email, senha: 'Segredo@123' })
      .expect(201);

    expect(reg.body).toMatchObject({ id: expect.any(Number), email });

    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, senha: 'Segredo@123' })
      .expect(200);

    const token = login.body.access_token as string;
    expect(token).toBeDefined();

    const me = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(me.body).toMatchObject({ id: reg.body.id, email });
  });
});
