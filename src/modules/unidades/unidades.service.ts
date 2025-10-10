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
import { UpdateUnidadePutDto } from './dto/update-unidade.dto';

@Injectable()
export class UnidadesService {
  constructor(
    @InjectRepository(Unidade) private readonly repo: Repository<Unidade>,
    @InjectRepository(Empreendimento)
    private readonly emps: Repository<Empreendimento>,
  ) {}

  async create(dto: CreateUnidadeDto) {
    const emp = await this.emps.findOne({
      where: { id: dto.empreendimentoId },
    });
    if (!emp) throw new BadRequestException('Empreendimento não encontrado');

    const model = this.repo.create({
      ...dto,
    });

    return this.repo.save(model);
  }

  async update(id: number, dto: UpdateUnidadePutDto) {
    const entity = await this.repo.preload({ id, ...dto });
    if (!entity) throw new NotFoundException('Unidade não encontrada.');

    try {
      return await this.repo.save(entity);
    } catch (e: any) {
      if (
        e?.code === 'ER_NO_REFERENCED_ROW_2' ||
        e?.code === 'ER_ROW_IS_REFERENCED_2'
      ) {
        throw new BadRequestException('empreendimentoId inválido.');
      }
      throw e;
    }
  }

  async remove(id: number): Promise<void> {
    const exists = await this.repo.findOne({ where: { id } });
    if (!exists) throw new NotFoundException('Unidade não encontrada.');

    await this.repo.delete(id);
  }

  async list(dto: ListUnidadesDto) {
    const { status, precoMin, precoMax, cidade, empreendimentoId } = dto;
    const page = dto.page ?? 1;
    const limit = Math.min(dto.limit ?? 10, 100);
    const skip = (page - 1) * limit;
    const order: 'ASC' | 'DESC' = (dto.order ?? 'asc').toUpperCase() as any;

    const qb = this.repo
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
    const unit = await this.repo.findOne({ where: { id } });
    if (!unit) throw new NotFoundException('Unidade não encontrada');
    return unit;
  }
}
