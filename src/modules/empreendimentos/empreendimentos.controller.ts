import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateEmpreendimentoDto } from './dto/create-empreendimento.dto';
import { EmpreendimentosService } from './empreendimentos.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('empreendimentos')
@Controller('empreendimentos')
export class EmpreendimentosController {
  constructor(private readonly service: EmpreendimentosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateEmpreendimentoDto) {
    return this.service.create(dto);
  }
}
