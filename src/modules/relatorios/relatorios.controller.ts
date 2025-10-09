import { Controller, Get } from '@nestjs/common';
import { RelatoriosService } from './relatorios.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('relatorios')
@Controller('relatorios')
export class RelatoriosController {
  constructor(private readonly service: RelatoriosService) {}

  @Get('contagem-por-status')
  getContagemPorStatus() {
    return this.service.countByStatus();
  }

  @Get('por-cidade')
  getPorCidade() {
    return this.service.countByCity();
  }
}