import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateEmpreendimentoDto } from './dto/create-empreendimento.dto';
import { EmpreendimentosService } from './empreendimentos.service';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { EmpreendimentoExample } from 'src/docs/examples/examples';

@ApiTags('empreendimentos')
@Controller('empreendimentos')
export class EmpreendimentosController {
  constructor(private readonly service: EmpreendimentosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Empreendimento criado',
    content: EmpreendimentoExample
  })
  create(@Body() dto: CreateEmpreendimentoDto) {
    return this.service.create(dto);
  }
}
