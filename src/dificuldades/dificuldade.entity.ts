import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Estudante } from '../estudantes/estudante.entity';

@Entity('dificuldades')
export class Dificuldade {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  estudanteId!: number;

  @ManyToOne(() => Estudante, (estudante) => estudante.dificuldades, { onDelete: 'CASCADE' })
  estudante?: Estudante;

  @Column({ type: 'varchar', length: 100 })
  disciplina!: string;

  @Column({ type: 'text' })
  descricao!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  registradaEm!: Date;
}
