import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstudantesModule } from '../estudantes/estudantes.module';
import { Evolucao } from './evolucao.entity';
import { EvolucoesController } from './evolucoes.controller';
import { EvolucoesService } from './evolucoes.service';

@Module({
  imports: [TypeOrmModule.forFeature([Evolucao]), EstudantesModule],
  controllers: [EvolucoesController],
  providers: [EvolucoesService],
})
export class EvolucoesModule {}
