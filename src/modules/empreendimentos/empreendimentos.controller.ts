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
} from '@nestjs/common';
import { CreateEmpreendimentoDto } from './dto/create-empreendimento.dto';
import { EmpreendimentosService } from './empreendimentos.service';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { EmpreendimentoExample } from 'src/docs/examples/examples';
import { UpdateEmpreendimentoPutDto } from './dto/update-empreendimento.dot';

@ApiTags('empreendimentos')
@Controller('empreendimentos')
export class EmpreendimentosController {
  constructor(private readonly service: EmpreendimentosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Empreendimento criado',
    content: EmpreendimentoExample,
  })
  create(@Body() dto: CreateEmpreendimentoDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Empreendimento atualizado',
    content: EmpreendimentoExample,
  })
  @ApiNotFoundResponse({ description: 'Empreendimento não encontrado' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEmpreendimentoPutDto,
  ) {
    return this.service.update(id, dto);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({
    description: 'Detalhes de um empreendimento',
    content: EmpreendimentoExample,
  })
  async unitDetails(@Param('id') id: number) {
    return this.service.findById(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Empreendimento deletado' })
  @ApiNotFoundResponse({ description: 'Empreendimento não encontrado' })
  @ApiConflictResponse({
    description: 'Existem unidades vinculadas a este empreendimento',
  })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.service.remove(id);
  }
}
