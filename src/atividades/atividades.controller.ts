import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { Atividade } from './atividade.entity';
import { AtividadesService } from './atividades.service';
import { AlterarStatusDto } from './dto/alterar-status.dto';
import { CriarAtividadeDto } from './dto/criar-atividade.dto';

@Controller('atividades')
export class AtividadesController {
  constructor(private readonly atividadesService: AtividadesService) {}

  @Get()
  listarTodas(): Promise<Atividade[]> {
    return this.atividadesService.listarTodas();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number): Promise<Atividade> {
    return this.atividadesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CriarAtividadeDto): Promise<Atividade> {
    return this.atividadesService.criar(dados);
  }

  @Patch(':id/status')
  alterarStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: AlterarStatusDto,
  ): Promise<Atividade> {
    return this.atividadesService.alterarStatus(id, dados.status);
  }
}
