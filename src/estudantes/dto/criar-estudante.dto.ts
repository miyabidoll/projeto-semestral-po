import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CriarEstudanteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nome!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  matricula!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  turma!: string;
}
