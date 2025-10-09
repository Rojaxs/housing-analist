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
  let unidadeId: number;

  beforeAll(async () => {
    app = await createTestApp();
    ds = app.get(DataSource);

    const emp = await ds.getRepository(Empreendimento).save({ nome: 'Residencial X', cidade: 'Caxias do Sul', uf: 'RS' });
    empId = emp.id;
    const u = await ds.getRepository(Unidade).save({
      empreendimentoId: empId, torre: 'A', numero: '101',
      area_privativa: '62.43', preco: '450000.00', status: StatusUnidade.DISPONIVEL
    });
    unidadeId = u.id;
    await ds.getRepository(Unidade).save({
      empreendimentoId: empId, torre: 'A', numero: '102',
      area_privativa: '82.43', preco: '600000.00', status: StatusUnidade.RESERVADO
    });
  });

  afterAll(async () => app.close());

  it('lista paginada com filtros e ordenação', async () => {
    const res = await request(app.getHttpServer())
      .get('/unidades')
      .query({ page: 1, limit: 10, order: 'asc', cidade: 'Caxias do Sul', status: 'DISPONIVEL' })
      .expect(200);

    expect(res.body).toMatchObject({
      page: 1, limit: 10, order: 'asc',
      total: expect.any(Number),
      data: expect.any(Array),
    });
    expect(res.body.data[0]).toEqual(
      expect.objectContaining({ empreendimentoId: empId, status: 'DISPONIVEL' }),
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
});
