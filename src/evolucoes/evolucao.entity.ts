import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Estudante } from '../estudantes/estudante.entity';

@Entity('evolucoes')
export class Evolucao {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  estudanteId!: number;

  @ManyToOne(() => Estudante, (estudante) => estudante.evolucoes, { onDelete: 'CASCADE' })
  estudante?: Estudante;

  @Column({ type: 'int' })
  nota!: number;

  @Column({ type: 'text', default: '' })
  observacao!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  registradaEm!: Date;
}
