import { Controller, Get } from '@nestjs/common';
import { RelatoriosService } from './relatorios.service';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { RelatoriosPorCidadeExample, RelatoriosPorStatusExample } from 'src/docs/examples/examples';

@ApiTags('relatorios')
@Controller('relatorios')
export class RelatoriosController {
  constructor(private readonly service: RelatoriosService) {}

  @Get('contagem-por-status')
  @ApiOkResponse({
      description: 'Listagem de unidades por status',
      content: RelatoriosPorStatusExample,
    })
  getContagemPorStatus() {
    return this.service.countByStatus();
  }

  @Get('por-cidade')
  @ApiOkResponse({
      description: 'Listagem de unidades por cidade',
      content: RelatoriosPorCidadeExample,
    })
  getPorCidade() {
    return this.service.countByCity();
  }
}