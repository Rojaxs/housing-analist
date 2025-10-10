import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Empreendimento } from '../../entities/empreendimento.entity';
import { Repository } from 'typeorm';
import { CreateEmpreendimentoDto } from './dto/create-empreendimento.dto';
import { Unidade } from 'src/entities/unidade.entity';
import { UpdateEmpreendimentoPutDto } from './dto/update-empreendimento.dot';

@Injectable()
export class EmpreendimentosService {
  constructor(
    @InjectRepository(Empreendimento)
    private readonly repo: Repository<Empreendimento>,
    @InjectRepository(Unidade) private readonly unidades: Repository<Unidade>,
  ) {}

  async create(dto: CreateEmpreendimentoDto) {
    const ent = this.repo.create(dto);
    return this.repo.save(ent);
  }

  async update(id: number, dto: UpdateEmpreendimentoPutDto) {
    const entity = await this.repo.preload({ id, ...dto });
    if (!entity) throw new NotFoundException('Empreendimento não encontrado.');
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const exists = await this.repo.findOne({ where: { id } });
    if (!exists) throw new NotFoundException('Empreendimento não encontrado.');

    const count = await this.unidades.count({
      where: { empreendimentoId: id },
    });
    if (count > 0) {
      throw new ConflictException(
        'Existem unidades vinculadas a este empreendimento.',
      );
    }

    await this.repo.delete(id);
  }

  async findById(id: number) {
    const unit = await this.repo.findOne({ where: { id } });
    if (!unit) throw new NotFoundException('EMpreendimento não encontrado');
    return unit;
  }
}
