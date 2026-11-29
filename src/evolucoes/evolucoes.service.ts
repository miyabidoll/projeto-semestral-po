import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstudantesService } from '../estudantes/estudantes.service';
import { CriarEvolucaoDto } from './dto/criar-evolucao.dto';
import { Evolucao } from './evolucao.entity';

@Injectable()
export class EvolucoesService {
  constructor(
    @InjectRepository(Evolucao)
    private readonly evolucoesRepository: Repository<Evolucao>,
    private readonly estudantesService: EstudantesService,
  ) {}

  listarTodas(): Promise<Evolucao[]> {
    return this.evolucoesRepository.find({ order: { id: 'ASC' } });
  }

  async buscarPorId(id: number): Promise<Evolucao> {
    const evolucao = await this.evolucoesRepository.findOneBy({ id });
    if (!evolucao) {
      throw new NotFoundException(`Evolução com id ${id} não encontrada`);
    }
    return evolucao;
  }

  async criar(dados: CriarEvolucaoDto): Promise<Evolucao> {
    await this.estudantesService.garantirQueExiste(dados.estudanteId);
    return this.evolucoesRepository.save(this.evolucoesRepository.create(dados));
  }

  async remover(id: number): Promise<void> {
    const evolucao = await this.buscarPorId(id);
    await this.evolucoesRepository.remove(evolucao);
  }
}
