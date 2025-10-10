import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { FavoritosService } from './favoritos.service';
import { ToggleFavoritoDto } from './dto/toggle-favorito.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiDefaultResponse,
  ApiGoneResponse,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ListFavoritosDto } from './dto/list-favoritos.dto';
import {
  FavoritoAddExample,
  ListFavoritosExample,
} from 'src/docs/examples/examples';

@ApiTags('favoritos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('favoritos')
export class FavoritosController {
  constructor(private readonly service: FavoritosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Favorito adicionado',
    content: FavoritoAddExample,
  })
  add(@Body() dto: ToggleFavoritoDto, @Req() req: any) {
    const userId: number = req.user.sub;
    return this.service.add(userId, dto.unidadeId);
  }

  @Delete(':unidadeId')
  @HttpCode(HttpStatus.OK)
  @ApiGoneResponse({
    description: 'Favorito removido',
    schema: { example: { code: 204, msg: 'Unidade removida dos favoritos' } },
  })
  remove(@Param('unidadeId', ParseIntPipe) unidadeId: number, @Req() req: any) {
    const userId: number = req.user.sub;
    return this.service.remove(userId, unidadeId);
  }

  @Get()
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiDefaultResponse({
    description: 'Listagem dos favoritos',
    content: ListFavoritosExample,
  })
  list(@Query() dto: ListFavoritosDto, @Req() req: any) {
    const userId: number = req.user.sub;
    return this.service.list(userId, dto);
  }
}
