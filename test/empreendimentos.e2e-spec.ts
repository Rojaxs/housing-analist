import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { createTestApp } from './utils/test-app';
import { DataSource } from 'typeorm';
import { Empreendimento } from 'src/entities/empreendimento.entity';
import { Unidade, StatusUnidade } from 'src/entities/unidade.entity';

describe('Empreendimentos E2E', () => {
  let app: INestApplication;
  let ds: DataSource;

  beforeAll(async () => {
    app = await createTestApp();
    ds = app.get(DataSource);
  });

  afterAll(async () => app.close());

  it('POST /empreendimentos → 201 (cria) e retorna o recurso', async () => {
    const payload = { nome: 'Emp c/ Unidades', cidade: 'Cidade A', uf: 'SP' };

    const res = await request(app.getHttpServer())
      .post('/empreendimentos')
      .send(payload)
      .expect(201);

    expect(res.body).toEqual(expect.objectContaining(payload));
    expect(res.body.id).toEqual(expect.any(Number));
  });

  it('PUT /empreendimentos/:id → 200', async () => {
    const created = await request(app.getHttpServer())
      .post('/empreendimentos')
      .send({ nome: 'Emp PUT', cidade: 'Cidade X', uf: 'RS' })
      .expect(201);

    const id = created.body.id as number;

    const payload = {
      nome: 'Emp PUT Atualizado',
      cidade: 'São José do Rio Preto',
      uf: 'SP',
    };

    const res = await request(app.getHttpServer())
      .put(`/empreendimentos/${id}`)
      .send(payload)
      .expect(200);

    expect(res.body).toEqual(expect.objectContaining({ id, ...payload }));

    await request(app.getHttpServer())
      .put(`/empreendimentos/${id}`)
      .send(payload)
      .expect(200);
  });

  it('PUT /empreendimentos/:id → 404 quando não existe', async () => {
    const payload = { nome: 'Inexistente', cidade: 'Cidade Y', uf: 'MG' };
    await request(app.getHttpServer())
      .put('/empreendimentos/999999')
      .send(payload)
      .expect(404);
  });

  it('PUT /empreendimentos/:id → 400 quando payload é inválido (UF com tamanho errado)', async () => {
    const created = await request(app.getHttpServer())
      .post('/empreendimentos')
      .send({ nome: 'Emp Validação', cidade: 'Cidade Z', uf: 'PR' })
      .expect(201);

    const id = created.body.id as number;

    const bad = { nome: 'Qualquer', cidade: 'Outra', uf: 'BRA' };

    const res = await request(app.getHttpServer())
      .put(`/empreendimentos/${id}`)
      .send(bad)
      .expect(400);

    expect(
      Array.isArray(res.body.message) || typeof res.body.message === 'string',
    ).toBe(true);
  });

  it('DELETE /empreendimentos/:id → 409 quando há unidades vinculadas', async () => {
    const emp = await ds.getRepository(Empreendimento).save({
      nome: 'Emp c/ Unidades',
      cidade: 'Cidade A',
      uf: 'SP',
    });
    await ds.getRepository(Unidade).save({
      empreendimentoId: emp.id,
      torre: 'A',
      numero: '101',
      area_privativa: '50.00',
      preco: '300000.00',
      status: StatusUnidade.DISPONIVEL,
    });

    const res = await request(app.getHttpServer())
      .delete(`/empreendimentos/${emp.id}`)
      .expect(409);

    expect((res.body.message || '').toLowerCase()).toContain('unidades');
  });

  it('DELETE /empreendimentos/:id → 204 (sem unidades vinculadas)', async () => {
    const emp = await ds.getRepository(Empreendimento).save({
      nome: 'Emp sem Unidades',
      cidade: 'Cidade B',
      uf: 'RS',
    });

    await request(app.getHttpServer())
      .delete(`/empreendimentos/${emp.id}`)
      .expect(204);

    await request(app.getHttpServer())
      .delete(`/empreendimentos/${emp.id}`)
      .expect(404);
  });

  it('DELETE /empreendimentos/:id → 404 quando não existe', async () => {
    await request(app.getHttpServer())
      .delete('/empreendimentos/999999')
      .expect(404);
  });
});
