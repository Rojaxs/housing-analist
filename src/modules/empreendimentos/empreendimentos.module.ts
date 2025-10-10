import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empreendimento } from '../../entities/empreendimento.entity';
import { EmpreendimentosService } from './empreendimentos.service';
import { EmpreendimentosController } from './empreendimentos.controller';
import { Unidade } from 'src/entities/unidade.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Empreendimento, Unidade])],
  providers: [EmpreendimentosService],
  controllers: [EmpreendimentosController],
  exports: [EmpreendimentosService],
})
export class EmpreendimentosModule {}
