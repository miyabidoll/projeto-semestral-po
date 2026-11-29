import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CriarDificuldadeDto {
  @IsInt()
  @Min(1)
  estudanteId!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  disciplina!: string;

  @IsString()
  @IsNotEmpty()
  descricao!: string;
}
