import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unidade } from '../../entities/unidade.entity';
import { UnidadesService } from './unidades.service';
import { UnidadesController } from './unidades.controller';
import { Empreendimento } from '../../entities/empreendimento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Unidade, Empreendimento])],
  providers: [UnidadesService],
  controllers: [UnidadesController],
})
export class UnidadesModule {}
