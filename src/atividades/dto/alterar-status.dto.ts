import { IsEnum } from 'class-validator';
import { StatusAtividade } from '../atividade.entity';

export class AlterarStatusDto {
  @IsEnum(StatusAtividade)
  status!: StatusAtividade;
}
