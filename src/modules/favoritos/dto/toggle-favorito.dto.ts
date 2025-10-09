import { IsInt } from 'class-validator';

export class ToggleFavoritoDto {
    @IsInt()
    unidadeId: number
}