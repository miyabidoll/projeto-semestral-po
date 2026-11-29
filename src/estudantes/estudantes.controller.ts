import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CriarEstudanteDto } from './dto/criar-estudante.dto';
import { Estudante } from './estudante.entity';
import { EstudantesService } from './estudantes.service';

@Controller('estudantes')
export class EstudantesController {
  constructor(private readonly estudantesService: EstudantesService) {}

  @Get()
  listarTodos(): Promise<Estudante[]> {
    return this.estudantesService.listarTodos();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number): Promise<Estudante> {
    return this.estudantesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CriarEstudanteDto): Promise<Estudante> {
    return this.estudantesService.criar(dados);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.estudantesService.remover(id);
  }
}
