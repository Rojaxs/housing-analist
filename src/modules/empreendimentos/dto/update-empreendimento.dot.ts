import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class UpdateEmpreendimentoPutDto {
  @IsString()
  @Length(1, 150)
  @ApiProperty({ example: 'Residêncial Portal das Flores' })
  nome: string;

  @IsString()
  @Length(1, 120)
  @ApiProperty({ example: 'São José do Rio Preto' })
  cidade: string;

  @IsString()
  @Length(2, 2)
  @ApiProperty({ example: 'SP' })
  uf: string;
}
