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
  Put,
  Query,
} from '@nestjs/common';
import { UnidadesService } from './unidades.service';
import { CreateUnidadeDto } from './dto/create-unidade.dto';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ListUnidadesDto } from './dto/list-unidades.dto';
import { UnidadeExample, UnidadeListExample } from 'src/docs/examples/examples';
import { UpdateUnidadePutDto } from './dto/update-unidade.dto';

@ApiTags('unidades')
@Controller('unidades')
export class UnidadesController {
  constructor(private readonly service: UnidadesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Criação de uma unidade',
    content: UnidadeExample,
  })
  create(@Body() dto: CreateUnidadeDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ description: 'Unidade atualizada', content: UnidadeExample })
  @ApiNotFoundResponse({ description: 'Unidade não encontrada' })
  @ApiBadRequestResponse({
    description: 'Dados inválidos (ex.: empreendimentoId inexistente)',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUnidadePutDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Unidade deletada' })
  @ApiNotFoundResponse({ description: 'Unidade não encontrada' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }

  @Get()
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ['DISPONIVEL', 'RESERVADO', 'VENDIDO'],
  })
  @ApiQuery({ name: 'precoMin', required: false, type: Number })
  @ApiQuery({ name: 'precoMax', required: false, type: Number })
  @ApiQuery({ name: 'cidade', required: false, type: String })
  @ApiQuery({ name: 'empreendimentoId', required: false, type: Number })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({
    name: 'order',
    required: false,
    enum: ['asc', 'desc'],
    example: 'asc',
  })
  @ApiOkResponse({
    description: 'Listagem de unidades',
    content: UnidadeListExample,
  })
  list(@Query() query: ListUnidadesDto) {
    return this.service.list(query);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({
    description: 'Detalhes de uma unidade',
    content: UnidadeExample,
  })
  async unitDetails(@Param('id') id: number) {
    return this.service.findById(id);
  }
}
