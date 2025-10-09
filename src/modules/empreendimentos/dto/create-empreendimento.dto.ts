import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, Length } from 'class-validator';

export class CreateEmpreendimentoDto {
  @IsNotEmpty()
  @Length(1, 150)
  @ApiProperty({ example: 'Residêncial Portal das Flores' })
  nome: string;

  @IsNotEmpty()
  @Length(1, 120)
  @ApiProperty({ example: 'São José do Rio Preto' })
  cidade: string;

  @IsNotEmpty()
  @Length(2, 2)
  @ApiProperty({ example: 'SP' })
  uf: string;
}
