import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empreendimento } from '../../entities/empreendimento.entity';
import { EmpreendimentosService } from './empreendimentos.service';
import { EmpreendimentosController } from './empreendimentos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Empreendimento])],
  providers: [EmpreendimentosService],
  controllers: [EmpreendimentosController],
  exports: [EmpreendimentosService],
})
export class EmpreendimentosModule {}
