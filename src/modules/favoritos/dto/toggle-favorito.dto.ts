import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class ToggleFavoritoDto {
    @IsInt()
    @ApiProperty({ example: 1 })
    unidadeId: number
}