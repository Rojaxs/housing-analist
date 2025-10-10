import {
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { StatusUnidade } from '../../../entities/unidade.entity';
import { ApiProperty } from '@nestjs/swagger';

export class ListUnidadesDto {
  @IsOptional()
  @IsEnum(StatusUnidade)
  @ApiProperty({ example: 'VENDIDO' })
  status?: StatusUnidade;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @ApiProperty({ example: 460000 })
  precoMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @ApiProperty({ example: 800000 })
  precoMax?: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'São José do Rio Preto' })
  cidade?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 2 })
  empreendimentoId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 1 })
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 10 })
  limit?: number = 10;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'asc' })
  order?: 'asc' | 'desc' = 'asc';
}
