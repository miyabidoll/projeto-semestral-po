import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Estudante } from './estudante.entity';
import { EstudantesController } from './estudantes.controller';
import { EstudantesService } from './estudantes.service';

@Module({
  imports: [TypeOrmModule.forFeature([Estudante])],
  controllers: [EstudantesController],
  providers: [EstudantesService],
  exports: [EstudantesService], // usado pelos outros três módulos
})
export class EstudantesModule {}
