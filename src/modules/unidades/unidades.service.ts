import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Empreendimento } from '../../entities/empreendimento.entity';
import { Unidade } from '../../entities/unidade.entity';
import { Repository } from 'typeorm';
import { CreateUnidadeDto } from './dto/create-unidade.dto';
import { ListUnidadesDto } from './dto/list-unidades.dto';

@Injectable()
export class UnidadesService {
  constructor(
    @InjectRepository(Unidade) private readonly unidades: Repository<Unidade>,
    @InjectRepository(Empreendimento)
    private readonly emps: Repository<Empreendimento>,
  ) {}

  async create(dto: CreateUnidadeDto) {
    const emp = await this.emps.findOne({
      where: { id: dto.empreendimentoId },
    });
    if (!emp) throw new BadRequestException('Empreendimento não encontrado');

    const model = this.unidades.create({
      ...dto,
    });

    return this.unidades.save(model);
  }

  async list(dto: ListUnidadesDto) {
    const { status, precoMin, precoMax, cidade, empreendimentoId } = dto;
    const page = dto.page ?? 1;
    const limit = Math.min(dto.limit ?? 10, 100);
    const skip = (page - 1) * limit;
    const order: 'ASC' | 'DESC' = (dto.order ?? 'asc').toUpperCase() as any;

    const qb = this.unidades
      .createQueryBuilder('u')
      .leftJoinAndSelect('u.empreendimento', 'e');

    if (status) qb.andWhere('u.status = :status', { status });
    if (precoMin) qb.andWhere('u.preco >= :precoMin', { precoMin });
    if (precoMax) qb.andWhere('u.preco <= :precoMax', { precoMax });
    if (empreendimentoId)
      qb.andWhere('u.empreendimentoId = :empreendimentoId', {
        empreendimentoId,
      });
    if (cidade) qb.andWhere('e.cidade = :cidade', { cidade });

    qb.orderBy('u.preco', order).skip(skip).take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      total,
      page,
      limit,
      order: order.toLowerCase(),
      data,
    };
  }

  async findById(id: number) {
    const unit = await this.unidades.findOne({ where: { id } });
    if (!unit) throw new NotFoundException('Unidade não encontrada');
    return unit;
  }
}
