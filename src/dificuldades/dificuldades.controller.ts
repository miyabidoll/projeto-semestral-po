import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Dificuldade } from './dificuldade.entity';
import { DificuldadesService } from './dificuldades.service';
import { CriarDificuldadeDto } from './dto/criar-dificuldade.dto';

@Controller('dificuldades')
export class DificuldadesController {
  constructor(private readonly dificuldadesService: DificuldadesService) {}

  @Get()
  listarTodas(): Promise<Dificuldade[]> {
    return this.dificuldadesService.listarTodas();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number): Promise<Dificuldade> {
    return this.dificuldadesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CriarDificuldadeDto): Promise<Dificuldade> {
    return this.dificuldadesService.criar(dados);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.dificuldadesService.remover(id);
  }
}
