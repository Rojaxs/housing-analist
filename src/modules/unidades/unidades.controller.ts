import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { UnidadesService } from './unidades.service';
import { CreateUnidadeDto } from './dto/create-unidade.dto';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ListUnidadesDto } from './dto/list-unidades.dto';

@ApiTags('unidades')
@Controller('unidades')
export class UnidadesController {
  constructor(private readonly service: UnidadesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateUnidadeDto) {
    return this.service.create(dto);
  }

  // GET /unidades?page&limit&order&status&precoMin&precoMax&cidade&empreendimentoId
  @Get()
  @ApiQuery({ name: 'status', required: false, enum: ['DISPONIVEL','RESERVADO','VENDIDO'] })
  @ApiQuery({ name: 'precoMin', required: false, type: Number })
  @ApiQuery({ name: 'precoMax', required: false, type: Number })
  @ApiQuery({ name: 'cidade', required: false, type: String })
  @ApiQuery({ name: 'empreendimentoId', required: false, type: Number })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'order', required: false, enum: ['asc','desc'], example: 'asc' })
  list(@Query() query: ListUnidadesDto) {
    return this.service.list(query);
  }

  @Get(":id")
  @ApiParam({ name: 'id', type: Number })
  async unitDetails(@Param('id') id: number) {
    return this.service.findById(id)
  }
}
