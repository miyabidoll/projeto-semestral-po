import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CriarEvolucaoDto } from './dto/criar-evolucao.dto';
import { Evolucao } from './evolucao.entity';
import { EvolucoesService } from './evolucoes.service';

@Controller('evolucoes')
export class EvolucoesController {
  constructor(private readonly evolucoesService: EvolucoesService) {}

  @Get()
  listarTodas(): Promise<Evolucao[]> {
    return this.evolucoesService.listarTodas();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number): Promise<Evolucao> {
    return this.evolucoesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CriarEvolucaoDto): Promise<Evolucao> {
    return this.evolucoesService.criar(dados);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.evolucoesService.remover(id);
  }
}
