import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {

  @IsNotEmpty()
  @ApiProperty({ example: 'Gabriel Rojas' })
  name: string;

  @IsEmail()
  @ApiProperty({ example: 'gabriel@teste.com' })
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  @ApiProperty({ example: 'segredo123' })
  senha: string;
}
