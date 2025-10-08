import { IsEnum, IsInt, IsOptional, IsPositive, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { StatusUnidade } from '../../../entities/unidade.entity';

export class ListUnidadesDto {
  @IsOptional()
  @IsEnum(StatusUnidade)
  status?: StatusUnidade;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  precoMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  precoMax?: number;

  @IsOptional()
  @IsString()
  cidade?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  empreendimentoId?: number;

  // paginação
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  order?: 'asc' | 'desc' = 'asc';
}
