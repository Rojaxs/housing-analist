import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNumberString,
  IsString,
  Length,
  Min,
} from 'class-validator';
import { StatusUnidade } from 'src/entities/unidade.entity';

export class UpdateUnidadePutDto {
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 1 })
  empreendimentoId: number;

  @IsString()
  @Length(1, 50)
  @ApiProperty({ example: 'A' })
  torre: string;

  @IsString()
  @Length(1, 50)
  @ApiProperty({ example: '935' })
  numero: string;

  @IsNumberString()
  @ApiProperty({ example: '89.70' })
  area_privativa: string;

  @IsNumberString()
  @ApiProperty({ example: '750000.00' })
  preco: string;

  @IsEnum(StatusUnidade)
  @ApiProperty({ example: 'VENDIDO' })
  status: StatusUnidade;
}
