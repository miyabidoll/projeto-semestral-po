import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstudantesService } from '../estudantes/estudantes.service';
import { Atividade, StatusAtividade } from './atividade.entity';
import { CriarAtividadeDto } from './dto/criar-atividade.dto';

@Injectable()
export class AtividadesService {
  constructor(
    @InjectRepository(Atividade)
    private readonly atividadesRepository: Repository<Atividade>,
    private readonly estudantesService: EstudantesService,
  ) {}

  listarTodas(): Promise<Atividade[]> {
    return this.atividadesRepository.find({ order: { id: 'ASC' } });
  }

  async buscarPorId(id: number): Promise<Atividade> {
    const atividade = await this.atividadesRepository.findOneBy({ id });
    if (!atividade) {
      throw new NotFoundException(`Atividade com id ${id} não encontrada`);
    }
    return atividade;
  }

  async criar(dados: CriarAtividadeDto): Promise<Atividade> {
    await this.estudantesService.garantirQueExiste(dados.estudanteId);
    return this.atividadesRepository.save(this.atividadesRepository.create(dados));
  }

  async alterarStatus(id: number, status: StatusAtividade): Promise<Atividade> {
    const atividade = await this.buscarPorId(id);
    atividade.alterarStatus(status);
    return this.atividadesRepository.save(atividade);
  }
}
