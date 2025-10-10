import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { createTestApp } from './utils/test-app';
import { DataSource } from 'typeorm';
import { Empreendimento } from '../src/entities/empreendimento.entity';
import { Unidade, StatusUnidade } from '../src/entities/unidade.entity';

async function auth(app: INestApplication) {
  const email = `gabriel${Date.now()}@teste.com`;
  await request(app.getHttpServer())
    .post('/auth/register')
    .send({ name: 'User', email, senha: 'Segredo@123' })
    .expect(201);
  const login = await request(app.getHttpServer())
    .post('/auth/login')
    .send({ email, senha: 'Segredo@123' })
    .expect(200);
  return login.body.access_token as string;
}

describe('Favoritos E2E', () => {
  let app: INestApplication;
  let token: string;
  let unidadeId: number;

  beforeAll(async () => {
    app = await createTestApp();
    token = await auth(app);

    const ds = app.get(DataSource);
    const emp = await ds.getRepository(Empreendimento).save({
      nome: 'Condomínio Y',
      cidade: 'São José do Rio Preto',
      uf: 'SP',
    });
    const u = await ds.getRepository(Unidade).save({
      empreendimentoId: emp.id,
      torre: 'B',
      numero: '305',
      area_privativa: '70.00',
      preco: '500000.00',
      status: StatusUnidade.DISPONIVEL,
    });
    unidadeId = u.id;
  });

  afterAll(async () => app.close());

  it('adiciona favorito', async () => {
    const res = await request(app.getHttpServer())
      .post('/favoritos')
      .set('Authorization', `Bearer ${token}`)
      .send({ unidadeId })
      .expect(201);
    expect(res.body).toMatchObject({ id: expect.any(Number), unidadeId });
  });

  it('não deixa favoritar a mesma unidade duas vezes', async () => {
    const res = await request(app.getHttpServer())
      .post('/favoritos')
      .set('Authorization', `Bearer ${token}`)
      .send({ unidadeId })
      .expect(400);
    expect(res.body.message).toMatch(/já cadastrada nos favoritos/i);
  });

  it('lista favoritos → devolve unidades', async () => {
    const res = await request(app.getHttpServer())
      .get('/favoritos')
      .set('Authorization', `Bearer ${token}`)
      .query({ page: 1, limit: 10 })
      .expect(200);
    expect(res.body.data[0]).toEqual(
      expect.objectContaining({
        id: unidadeId,
        empreendimentoId: expect.any(Number),
      }),
    );
  });

  it('remove favorito', async () => {
    await request(app.getHttpServer())
      .delete(`/favoritos/${unidadeId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });
});
