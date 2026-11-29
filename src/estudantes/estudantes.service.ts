import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CriarEstudanteDto } from './dto/criar-estudante.dto';
import { Estudante } from './estudante.entity';

@Injectable()
export class EstudantesService {
  constructor(
    @InjectRepository(Estudante)
    private readonly estudantesRepository: Repository<Estudante>,
  ) {}

  listarTodos(): Promise<Estudante[]> {
    return this.estudantesRepository.find({ order: { id: 'ASC' } });
  }

  // Resumo completo: dados, dificuldades, atividades e evolução
  async buscarPorId(id: number): Promise<Estudante> {
    const estudante = await this.estudantesRepository.findOne({
      where: { id },
      relations: { dificuldades: true, atividades: true, evolucoes: true },
      order: { evolucoes: { id: 'ASC' } },
    });
    if (!estudante) {
      throw new NotFoundException(`Estudante com id ${id} não encontrado`);
    }
    return estudante;
  }

  async criar(dados: CriarEstudanteDto): Promise<Estudante> {
    const jaExiste = await this.estudantesRepository.existsBy({
      matricula: dados.matricula,
    });
    if (jaExiste) {
      throw new ConflictException('Já existe estudante com essa matrícula');
    }
    return this.estudantesRepository.save(this.estudantesRepository.create(dados));
  }

  async remover(id: number): Promise<void> {
    await this.garantirQueExiste(id);
    await this.estudantesRepository.delete(id);
  }

  // Usado também pelos outros módulos antes de gravar um registro do estudante
  async garantirQueExiste(id: number): Promise<void> {
    const existe = await this.estudantesRepository.existsBy({ id });
    if (!existe) {
      throw new NotFoundException(`Estudante com id ${id} não encontrado`);
    }
  }
}
