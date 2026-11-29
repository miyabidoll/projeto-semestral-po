import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Atividade } from '../atividades/atividade.entity';
import { Dificuldade } from '../dificuldades/dificuldade.entity';
import { Evolucao } from '../evolucoes/evolucao.entity';

@Entity('estudantes')
export class Estudante {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 150 })
  nome!: string;

  @Column({ type: 'varchar', length: 30, unique: true })
  matricula!: string;

  @Column({ type: 'varchar', length: 30 })
  turma!: string;

  @OneToMany(() => Dificuldade, (dificuldade) => dificuldade.estudante)
  dificuldades?: Dificuldade[];

  @OneToMany(() => Atividade, (atividade) => atividade.estudante)
  atividades?: Atividade[];

  @OneToMany(() => Evolucao, (evolucao) => evolucao.estudante)
  evolucoes?: Evolucao[];
}
