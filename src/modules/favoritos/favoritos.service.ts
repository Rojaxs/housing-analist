import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorito } from '../../entities/favorito.entity';
import { Unidade } from '../../entities/unidade.entity';
import { ListFavoritosDto } from './dto/list-favoritos.dto';

@Injectable()
export class FavoritosService {
  constructor(
    @InjectRepository(Favorito) private readonly favs: Repository<Favorito>,
    @InjectRepository(Unidade) private readonly unidades: Repository<Unidade>,
  ) {}

  async add(userId: number, unidadeId: number) {

    const exists = await this.unidades.exists({ where: { id: unidadeId } });
    if (!exists) throw new NotFoundException('Unidade não encontrada');

    try {
      const fav = this.favs.create({ userId, unidadeId });
      
      return await this.favs.save(fav);
    } catch (error: any) {
      if (error?.driverError?.code === 'ER_DUP_ENTRY') {
        throw new BadRequestException('Unidade já cadastrada nos favoritos');
      }
      throw error;
    }
  }

  async remove(userId: number, unidadeId: number) {
    const res = await this.favs.delete({ userId, unidadeId });
    if (!res.affected) throw new NotFoundException('Favorito não encontrado');
    return { 
      code: 200,
      msg: "Unidade removida dos favoritos"
     };
  }

  async list(userId: number, dto: ListFavoritosDto) {
    const page = dto.page ?? 1;
    const limit = Math.min(dto.limit ?? 10, 100);
    const skip = (page - 1) * limit;

    const [rows, total] = await this.favs.findAndCount({
      where: { userId },
      relations: { unidade: true },
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    const data = rows.map((f) => f.unidade);

    return { total, page, limit, data };
  }
}
