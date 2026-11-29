import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstudantesModule } from '../estudantes/estudantes.module';
import { Dificuldade } from './dificuldade.entity';
import { DificuldadesController } from './dificuldades.controller';
import { DificuldadesService } from './dificuldades.service';

@Module({
  imports: [TypeOrmModule.forFeature([Dificuldade]), EstudantesModule],
  controllers: [DificuldadesController],
  providers: [DificuldadesService],
})
export class DificuldadesModule {}
