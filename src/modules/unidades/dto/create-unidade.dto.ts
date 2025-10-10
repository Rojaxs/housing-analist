import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumberString,
  Length,
} from 'class-validator';
import { StatusUnidade } from '../../../entities/unidade.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUnidadeDto {
  @IsInt()
  @ApiProperty({ example: 2 })
  empreendimentoId: number;

  @Length(1, 50)
  @ApiProperty({ example: 'A' })
  torre: string;

  @IsNotEmpty()
  @Length(1, 50)
  @ApiProperty({ example: '935' })
  numero: string;

  @IsNumberString()
  @ApiProperty({ example: '87.90' })
  area_privativa: string;

  @IsNumberString()
  @ApiProperty({ example: '570000.00' })
  preco: string;

  @IsEnum(StatusUnidade)
  @ApiProperty({ example: 'RESERVADO' })
  status: StatusUnidade;
}
