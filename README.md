# Recupera — acompanhamento da recuperação de estudantes

Trabalho semestral de Programação Orientada a Objetos (Prof. Maikon Bueno, 2026/2).
API em **NestJS** com **PostgreSQL** (TypeORM).

## Como executar

Requisitos: Node.js 20 ou superior e Docker com Docker Compose.

```sh
npm install
docker compose up --build -d
npx ts-node src/seed.ts
```

A API fica em `http://localhost:3000`. O TypeORM cria as tabelas sozinho e o seed preenche os dados de exemplo. O seed **apaga os dados atuais** antes de inserir, então pode ser rodado várias vezes.

Se a porta 3000 ou 5432 já estiver em uso, copie `.env.example` para `.env` e troque `APP_PORT` ou `DB_PORT`.

Para parar: `docker compose down`.

## Módulos e rotas

Quatro módulos separados por domínio, cada um com 4 rotas.

| Módulo | Método | Rota | O que faz |
| --- | --- | --- | --- |
| estudantes | GET | `/estudantes` | lista os estudantes |
| | GET | `/estudantes/:id` | resumo: dados, dificuldades, atividades e evolução |
| | POST | `/estudantes` | cadastra um estudante |
| | DELETE | `/estudantes/:id` | remove o estudante e os registros dele |
| dificuldades | GET | `/dificuldades` | lista as dificuldades |
| | GET | `/dificuldades/:id` | busca uma dificuldade |
| | POST | `/dificuldades` | registra uma dificuldade |
| | DELETE | `/dificuldades/:id` | remove uma dificuldade |
| atividades | GET | `/atividades` | lista as atividades de recuperação |
| | GET | `/atividades/:id` | busca uma atividade |
| | POST | `/atividades` | cadastra uma atividade (começa `pendente`) |
| | PATCH | `/atividades/:id/status` | muda o status |
| evolucoes | GET | `/evolucoes` | lista os registros de evolução |
| | GET | `/evolucoes/:id` | busca um registro |
| | POST | `/evolucoes` | registra uma nota |
| | DELETE | `/evolucoes/:id` | remove um registro |

## Regras de negócio

| Regra | Resposta |
| --- | --- |
| Matrícula não pode repetir | 409 |
| Campos obrigatórios; nota inteira de 0 a 10; status válido | 400 |
| Registro para estudante que não existe | 404 |
| Atividade concluída não pode mudar de status | 409 |

## Como o código está organizado

```
src/
  main.ts            liga a API e ativa a validação
  app.module.ts      conecta no banco e importa os 4 módulos
  seed.ts            dados de exemplo
  estudantes/        (os outros módulos têm a mesma estrutura)
    estudantes.module.ts       junta as peças do módulo
    estudantes.controller.ts   recebe a requisição HTTP
    estudantes.service.ts      regras de negócio e acesso ao banco
    estudante.entity.ts        classe que vira tabela
    dto/                       formato e validação do corpo da requisição
```

Caminho de uma requisição: **Controller → Service → Repository (TypeORM) → PostgreSQL**.

## Onde está a Orientação a Objetos

| Conceito | Onde ver no código |
| --- | --- |
| **Classe e objeto** | entidades, services, controllers e DTOs são classes. Cada linha do banco vira um objeto. |
| **Encapsulamento** | `Atividade.alterarStatus()` guarda a regra "concluída não muda" dentro do próprio objeto. Nos services, o repositório é `private readonly`. |
| **Injeção de dependência** | o service é recebido no construtor; quem cria o objeto é o NestJS, não usamos `new`. |
| **Composição** | `DificuldadesService`, `AtividadesService` e `EvolucoesService` usam o `EstudantesService` para conferir se o estudante existe, sem repetir código. |
| **Associação** | um `Estudante` tem várias dificuldades, atividades e evoluções (`@OneToMany` / `@ManyToOne`). |
| **Enum** | `StatusAtividade` limita os status possíveis. |
| **Herança** | `NotFoundException` e `ConflictException` herdam de `HttpException`, do NestJS. |
| **Decorators** | `@Module`, `@Controller`, `@Injectable`, `@Entity` e `@IsInt` dizem ao framework o papel de cada classe ou campo. |

## Perguntas que o professor pode fazer

- **O que é um módulo no NestJS?** Uma classe com `@Module` que agrupa controller, service e entidade de um domínio.
- **Qual a diferença entre controller e service?** O controller trata o HTTP; o service tem a regra de negócio.
- **Para que serve o DTO?** Define o que a requisição pode enviar. O `ValidationPipe` responde 400 se estiver errado, e `whitelist: true` descarta campos que não estão no DTO.
- **Por que o `EstudantesModule` tem `exports`?** Para os outros módulos poderem usar o `EstudantesService`.
- **O que faz o `synchronize: true`?** Cria e atualiza as tabelas a partir das entidades. É prático no trabalho; em produção usaríamos migrations.
- **O que faz o `ParseIntPipe`?** Converte o `:id` para número e responde 400 se não for número.
- **O que acontece ao remover um estudante?** O `onDelete: 'CASCADE'` faz o banco apagar os registros ligados a ele.

## Roteiro de demonstração

Antes de começar, rode `npx ts-node src/seed.ts`. Assim os registros criados no roteiro recebem o id 3. Os comandos usam `curl` no Git Bash; no PowerShell as aspas do JSON não funcionam da mesma forma.

**1. Listar os estudantes do seed**

```bash
curl http://localhost:3000/estudantes
```

**2. Cadastrar um estudante**

```bash
curl -X POST http://localhost:3000/estudantes -H "Content-Type: application/json" -d '{"nome":"Carla Dias","matricula":"2026003","turma":"6A"}'
```

**3. Registrar uma dificuldade**

```bash
curl -X POST http://localhost:3000/dificuldades -H "Content-Type: application/json" -d '{"estudanteId":3,"disciplina":"Matematica","descricao":"Dificuldade com multiplicacao"}'
```

**4. Cadastrar uma atividade de recuperação**

```bash
curl -X POST http://localhost:3000/atividades -H "Content-Type: application/json" -d '{"estudanteId":3,"titulo":"Tabuada","descricao":"Exercicios da tabuada"}'
```

**5. Acompanhar a atividade**

```bash
curl -X PATCH http://localhost:3000/atividades/3/status -H "Content-Type: application/json" -d '{"status":"em_andamento"}'
```

```bash
curl -X PATCH http://localhost:3000/atividades/3/status -H "Content-Type: application/json" -d '{"status":"concluida"}'
```

**6. Registrar a evolução**

```bash
curl -X POST http://localhost:3000/evolucoes -H "Content-Type: application/json" -d '{"estudanteId":3,"nota":7,"observacao":"Melhorou na tabuada"}'
```

**7. Ver o resumo completo do estudante**

```bash
curl http://localhost:3000/estudantes/3
```

**8. Mostrar as regras de negócio**

Reabrir atividade concluída (409):

```bash
curl -i -X PATCH http://localhost:3000/atividades/3/status -H "Content-Type: application/json" -d '{"status":"pendente"}'
```

Nota fora de 0 a 10 (400):

```bash
curl -i -X POST http://localhost:3000/evolucoes -H "Content-Type: application/json" -d '{"estudanteId":3,"nota":11}'
```

Matrícula repetida (409):

```bash
curl -i -X POST http://localhost:3000/estudantes -H "Content-Type: application/json" -d '{"nome":"Outra","matricula":"2026003","turma":"6A"}'
```

Estudante inexistente (404):

```bash
curl -i http://localhost:3000/estudantes/99
```

**9. Remover um registro**

```bash
curl -i -X DELETE http://localhost:3000/estudantes/3
```
