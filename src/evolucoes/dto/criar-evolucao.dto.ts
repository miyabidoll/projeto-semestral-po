import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CriarEvolucaoDto {
  @IsInt()
  @Min(1)
  estudanteId!: number;

  @IsInt()
  @Min(0)
  @Max(10)
  nota!: number;

  @IsOptional()
  @IsString()
  observacao?: string;
}
