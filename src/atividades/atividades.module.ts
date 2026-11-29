import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstudantesModule } from '../estudantes/estudantes.module';
import { Atividade } from './atividade.entity';
import { AtividadesController } from './atividades.controller';
import { AtividadesService } from './atividades.service';

@Module({
  imports: [TypeOrmModule.forFeature([Atividade]), EstudantesModule],
  controllers: [AtividadesController],
  providers: [AtividadesService],
})
export class AtividadesModule {}
