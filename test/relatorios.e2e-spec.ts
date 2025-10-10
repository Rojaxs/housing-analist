import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { createTestApp } from './utils/test-app';

describe('Relatórios E2E', () => {
  let app: INestApplication;
  beforeAll(async () => (app = await createTestApp()));
  afterAll(async () => app.close());

  it('contagem por status', async () => {
    const res = await request(app.getHttpServer())
      .get('/relatorios/contagem-por-status')
      .expect(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        DISPONIVEL: expect.any(Number),
        RESERVADO: expect.any(Number),
        VENDIDO: expect.any(Number),
      }),
    );
  });

  it('por cidade', async () => {
    const res = await request(app.getHttpServer())
      .get('/relatorios/por-cidade')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    if (res.body.length) {
      expect(res.body[0]).toEqual(
        expect.objectContaining({
          cidade: expect.any(String),
          total: expect.any(Number),
        }),
      );
    }
  });
});
