import { ConflictException } from '@nestjs/common';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Estudante } from '../estudantes/estudante.entity';

export enum StatusAtividade {
  PENDENTE = 'pendente',
  EM_ANDAMENTO = 'em_andamento',
  CONCLUIDA = 'concluida',
}

@Entity('atividades')
export class Atividade {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  estudanteId!: number;

  @ManyToOne(() => Estudante, (estudante) => estudante.atividades, { onDelete: 'CASCADE' })
  estudante?: Estudante;

  @Column({ type: 'varchar', length: 150 })
  titulo!: string;

  @Column({ type: 'text' })
  descricao!: string;

  @Column({ type: 'enum', enum: StatusAtividade, default: StatusAtividade.PENDENTE })
  status!: StatusAtividade;

  @Column({ type: 'timestamptz', nullable: true })
  concluidaEm!: Date | null;

  // Regra de negócio dentro do próprio objeto (encapsulamento)
  alterarStatus(novoStatus: StatusAtividade): void {
    if (this.status === StatusAtividade.CONCLUIDA) {
      throw new ConflictException('Atividade já concluída não pode ser alterada');
    }
    this.status = novoStatus;
    this.concluidaEm = novoStatus === StatusAtividade.CONCLUIDA ? new Date() : null;
  }
}
