import { IsEnum, IsInt, IsNotEmpty, IsNumberString, Length } from 'class-validator';
import { StatusUnidade } from '../../../entities/unidade.entity';

export class CreateUnidadeDto {
  @IsInt()
  empreendimentoId: number;

  @Length(1, 50)
  torre: string;

  @IsNotEmpty()
  @Length(1, 50)
  numero: string;

  @IsNumberString()
  area_privativa: string;

  @IsNumberString()
  preco: string;

  @IsEnum(StatusUnidade)
  status: StatusUnidade;
}
