import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstudantesService } from '../estudantes/estudantes.service';
import { Dificuldade } from './dificuldade.entity';
import { CriarDificuldadeDto } from './dto/criar-dificuldade.dto';

@Injectable()
export class DificuldadesService {
  constructor(
    @InjectRepository(Dificuldade)
    private readonly dificuldadesRepository: Repository<Dificuldade>,
    private readonly estudantesService: EstudantesService,
  ) {}

  listarTodas(): Promise<Dificuldade[]> {
    return this.dificuldadesRepository.find({ order: { id: 'ASC' } });
  }

  async buscarPorId(id: number): Promise<Dificuldade> {
    const dificuldade = await this.dificuldadesRepository.findOneBy({ id });
    if (!dificuldade) {
      throw new NotFoundException(`Dificuldade com id ${id} não encontrada`);
    }
    return dificuldade;
  }

  async criar(dados: CriarDificuldadeDto): Promise<Dificuldade> {
    await this.estudantesService.garantirQueExiste(dados.estudanteId);
    return this.dificuldadesRepository.save(this.dificuldadesRepository.create(dados));
  }

  async remover(id: number): Promise<void> {
    const dificuldade = await this.buscarPorId(id);
    await this.dificuldadesRepository.remove(dificuldade);
  }
}
