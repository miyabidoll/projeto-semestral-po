import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AtividadesModule } from './atividades/atividades.module';
import { DificuldadesModule } from './dificuldades/dificuldades.module';
import { EstudantesModule } from './estudantes/estudantes.module';
import { EvolucoesModule } from './evolucoes/evolucoes.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        host: config.get<string>('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 5432)),
        username: config.get<string>('DB_USERNAME', 'postgres'),
        password: config.get<string>('DB_PASSWORD', 'postgres'),
        database: config.get<string>('DB_DATABASE', 'recupera'),
        autoLoadEntities: true,
        synchronize: true, // cria as tabelas a partir das entidades
      }),
    }),
    EstudantesModule,
    DificuldadesModule,
    AtividadesModule,
    EvolucoesModule,
  ],
})
export class AppModule {}
