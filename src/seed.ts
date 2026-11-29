import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { Atividade, StatusAtividade } from './atividades/atividade.entity';
import { Dificuldade } from './dificuldades/dificuldade.entity';
import { Estudante } from './estudantes/estudante.entity';
import { Evolucao } from './evolucoes/evolucao.entity';

// Rodar com: npx ts-node src/seed.ts
async function seed() {
  // Sobe a aplicação sem o servidor HTTP, só para usar a conexão com o banco
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error'] });
  const banco = app.get(DataSource);

  // Apaga os dados e reinicia os ids, para o seed poder rodar várias vezes
  await banco.query(
    'TRUNCATE TABLE evolucoes, atividades, dificuldades, estudantes RESTART IDENTITY CASCADE',
  );

  const estudantes = banco.getRepository(Estudante);
  const ana = await estudantes.save({ nome: 'Ana Souza', matricula: '2026001', turma: '6º A' });
  const bruno = await estudantes.save({ nome: 'Bruno Lima', matricula: '2026002', turma: '7º B' });

  await banco.getRepository(Dificuldade).save([
    { estudanteId: ana.id, disciplina: 'Matemática', descricao: 'Dificuldade com frações' },
    {
      estudanteId: bruno.id,
      disciplina: 'Português',
      descricao: 'Dificuldade em interpretação de texto',
    },
  ]);

  await banco.getRepository(Atividade).save([
    {
      estudanteId: ana.id,
      titulo: 'Lista de frações',
      descricao: 'Exercícios de adição e subtração de frações',
      status: StatusAtividade.EM_ANDAMENTO,
    },
    {
      estudanteId: bruno.id,
      titulo: 'Leitura guiada',
      descricao: 'Ler um conto e responder às perguntas',
    },
  ]);

  await banco.getRepository(Evolucao).save([
    { estudanteId: ana.id, nota: 4, observacao: 'Avaliação diagnóstica inicial' },
    { estudanteId: bruno.id, nota: 5, observacao: 'Avaliação diagnóstica inicial' },
  ]);

  console.log('Seed concluído: estudantes, dificuldades, atividades e evoluções.');
  await app.close();
}

seed().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
