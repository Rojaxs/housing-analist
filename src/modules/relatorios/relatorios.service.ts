// src/modules/relatorios/relatorios.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unidade } from '../../entities/unidade.entity';

type StatusKey = 'DISPONIVEL' | 'RESERVADO' | 'VENDIDO';

@Injectable()
export class RelatoriosService {
  constructor(
    @InjectRepository(Unidade) private readonly unidades: Repository<Unidade>,
  ) {}

  async countByStatus() {
    const rows = await this.unidades
      .createQueryBuilder('u')
      .select('u.status', 'status')
      .addSelect('COUNT(*)', 'total')
      .groupBy('u.status')
      .getRawMany<{ status: StatusKey; total: string }>();

    const base: Record<StatusKey, number> = {
      DISPONIVEL: 0,
      RESERVADO: 0,
      VENDIDO: 0,
    };
    for (const r of rows) base[r.status] = Number(r.total);

    return base;
  }

  async countByCity() {
    const rows = await this.unidades
      .createQueryBuilder('u')
      .leftJoin('u.empreendimento', 'e')
      .select('e.cidade', 'cidade')
      .addSelect('COUNT(*)', 'total')
      .groupBy('e.cidade')
      .orderBy('total', 'DESC')
      .getRawMany<{ cidade: string; total: string }>();

    return rows.map(r => ({ cidade: r.cidade, total: Number(r.total) }));
  }
}
