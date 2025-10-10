import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { createTestApp } from './utils/test-app';
import { DataSource } from 'typeorm';
import { Empreendimento } from 'src/entities/empreendimento.entity';
import { Unidade, StatusUnidade } from 'src/entities/unidade.entity';

describe('Empreendimentos DELETE E2E', () => {
  let app: INestApplication;
  let ds: DataSource;

  beforeAll(async () => {
    app = await createTestApp();
    ds = app.get(DataSource);
  });

  afterAll(async () => app.close());

  it('DELETE /empreendimentos/:id → 409 quando há unidades vinculadas', async () => {
    // já testa o create junto com 1 unidade filha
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

    expect((res.body.message || '').toLowerCase())
      .toContain('unidades');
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
