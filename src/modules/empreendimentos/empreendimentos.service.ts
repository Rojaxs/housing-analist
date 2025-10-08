import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Empreendimento } from '../../entities/empreendimento.entity';
import { Repository } from 'typeorm';
import { CreateEmpreendimentoDto } from './dto/create-empreendimento.dto';

@Injectable()
export class EmpreendimentosService {
  constructor(
    @InjectRepository(Empreendimento)
    private readonly repo: Repository<Empreendimento>,
  ) {}

  async create(dto: CreateEmpreendimentoDto) {
    const ent = this.repo.create(dto);
    return this.repo.save(ent);
  }
}
