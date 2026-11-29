import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CriarAtividadeDto {
  @IsInt()
  @Min(1)
  estudanteId!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  titulo!: string;

  @IsString()
  @IsNotEmpty()
  descricao!: string;
}
