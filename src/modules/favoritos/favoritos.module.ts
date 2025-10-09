import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorito } from '../../entities/favorito.entity';
import { Unidade } from '../../entities/unidade.entity';
import { FavoritosService } from './favoritos.service';
import { FavoritosController } from './favoritos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Favorito, Unidade])],
  providers: [FavoritosService],
  controllers: [FavoritosController],
})
export class FavoritosModule {}
