import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { createTestApp } from './utils/test-app';
import { DataSource } from 'typeorm';
import { Unidade, StatusUnidade } from '../src/entities/unidade.entity';
import { Empreendimento } from '../src/entities/empreendimento.entity';

describe('Unidades E2E', () => {
  let app: INestApplication;
  let ds: DataSource;
  let empId: number;
  let emp2Id: number;
  let unidadeId: number;

  beforeAll(async () => {
    app = await createTestApp();
    ds = app.get(DataSource);

    const emp = await ds
      .getRepository(Empreendimento)
      .save({ nome: 'Residencial X', cidade: 'Caxias do Sul', uf: 'RS' });
    empId = emp.id;
    const unidade = await ds.getRepository(Unidade).save({
      empreendimentoId: empId,
      torre: 'A',
      numero: '101',
      area_privativa: '62.43',
      preco: '450000.00',
      status: StatusUnidade.DISPONIVEL,
    });
    unidadeId = unidade.id;
    await ds.getRepository(Unidade).save({
      empreendimentoId: empId,
      torre: 'A',
      numero: '102',
      area_privativa: '82.43',
      preco: '600000.00',
      status: StatusUnidade.RESERVADO,
    });

    const emp2 = await ds.getRepository(Empreendimento).save({
      nome: 'Residencial Y',
      cidade: 'São José do Rio Preto',
      uf: 'SP',
    });
    emp2Id = emp2.id;
  });

  afterAll(async () => app.close());

  it('lista paginada com filtros e ordenação', async () => {
    const res = await request(app.getHttpServer())
      .get('/unidades')
      .query({
        page: 1,
        limit: 10,
        order: 'asc',
        cidade: 'Caxias do Sul',
        status: 'DISPONIVEL',
      })
      .expect(200);

    expect(res.body).toMatchObject({
      page: 1,
      limit: 10,
      order: 'asc',
      total: expect.any(Number),
      data: expect.any(Array),
    });
    expect(res.body.data[0]).toEqual(
      expect.objectContaining({
        empreendimentoId: empId,
        status: 'DISPONIVEL',
      }),
    );
  });

  it('detalhar unidade existente', async () => {
    const res = await request(app.getHttpServer())
      .get(`/unidades/${unidadeId}`)
      .expect(200);
    expect(res.body.id).toBe(unidadeId);
  });

  it('detalhar unidade inexistente → 404', async () => {
    await request(app.getHttpServer()).get('/unidades/999999').expect(404);
  });

  it('PUT /unidades/:id → 200 (atualização completa)', async () => {
    const payload = {
      empreendimentoId: emp2Id,
      torre: 'B',
      numero: '305',
      area_privativa: '70.00',
      preco: '520000.00',
      status: StatusUnidade.RESERVADO,
    };

    const res = await request(app.getHttpServer())
      .put(`/unidades/${unidadeId}`)
      .send(payload)
      .expect(200);

    expect(res.body).toEqual(
      expect.objectContaining({
        id: unidadeId,
        empreendimentoId: emp2Id,
        torre: 'B',
        numero: '305',
        area_privativa: '70.00',
        preco: '520000.00',
        status: 'RESERVADO',
      }),
    );

    await request(app.getHttpServer())
      .put(`/unidades/${unidadeId}`)
      .send(payload)
      .expect(200);
  });

  it('PUT /unidades/:id → 404 quando a unidade não existe', async () => {
    const payload = {
      empreendimentoId: empId,
      torre: 'C',
      numero: '999',
      area_privativa: '50.00',
      preco: '300000.00',
      status: StatusUnidade.DISPONIVEL,
    };

    await request(app.getHttpServer())
      .put(`/unidades/999999`)
      .send(payload)
      .expect(404);
  });

  it('PUT /unidades/:id → 400 quando empreendimentoId é inválido', async () => {
    const payload = {
      empreendimentoId: 987654321,
      torre: 'D',
      numero: '401',
      area_privativa: '60.00',
      preco: '350000.00',
      status: StatusUnidade.DISPONIVEL,
    };

    const res = await request(app.getHttpServer())
      .put(`/unidades/${unidadeId}`)
      .send(payload)
      .expect(400);

    expect((res.body.message || '').toLowerCase()).toContain(
      'empreendimentoid',
    );
  });

  it('DELETE /unidades/:id → 204 (remove com sucesso)', async () => {
    const u = await ds.getRepository(Unidade).save({
      empreendimentoId: empId,
      torre: 'Z',
      numero: '999',
      area_privativa: '10.00',
      preco: '1000.00',
      status: StatusUnidade.DISPONIVEL,
    });

    await request(app.getHttpServer()).delete(`/unidades/${u.id}`).expect(204);

    await request(app.getHttpServer()).get(`/unidades/${u.id}`).expect(404);
  });

  it('DELETE /unidades/:id → 404 quando não existe', async () => {
    await request(app.getHttpServer()).delete('/unidades/999999').expect(404);
  });
});
