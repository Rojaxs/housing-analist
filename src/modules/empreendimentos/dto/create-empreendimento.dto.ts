import { IsNotEmpty, Length } from 'class-validator';

export class CreateEmpreendimentoDto {
  @IsNotEmpty()
  @Length(1, 150)
  nome: string;

  @IsNotEmpty()
  @Length(1, 120)
  cidade: string;

  @IsNotEmpty()
  @Length(2, 2)
  uf: string;
}
