# HousingAnalist — API (NestJS + TypeORM + MySQL)

API do teste técnico “HousingAnalist”. Fornece autenticação JWT, listagem/consulta de unidades com filtros e paginação, favoritos por usuário e relatórios agregados.

## Tecnologias
- **NestJS**
- **TypeORM** com **MySQL**
- **Swagger/OpenAPI** (`/doc`)
- **JWT** (login/me) e **bcryptjs**
- **Jest + Supertest** (E2E) com **Testcontainers** para MySQL
- **Dockerfile** + **docker-compose**

---

## Endpoints (resumo)
- **Auth**
  - `POST /auth/register` — cria usuário (nome, email, senha)
  - `POST /auth/login` — retorna `access_token (JWT)`
  - `GET  /auth/me` — perfil do usuário autenticado (Bearer)
- **Empreendimentos**
  - `POST /empreendimentos` — Cria o empreendimento
  - `PUT /empreendimentos/:id` — atualiza o empreendimento
  - `DELETE /empreendimentos/:id` — deleta o empreendimento
- **Unidades**
  - `POST /unidades` — cria a unidade vinculada a um empreendimento
  - `GET /unidades` — filtros: `status, precoMin, precoMax, cidade, empreendimentoId` + `page/limit` + `order=asc|desc`
  - `GET /unidades/:id` — detalhes de uma única unidade
  - `PUT /unidades/:id` — atualiza a unidade 
  - `DELETE /unidades/:id` — deleta a unidade 
- **Favoritos**
  - `POST /favoritos` `{"unidadeId"}` — adiciona
  - `DELETE /favoritos/:unidadeId` — remove
  - `GET /favoritos` — lista paginada (devolve **unidades**)
- **Relatórios**
  - `GET /relatorios/contagem-por-status` → `{ DISPONIVEL, RESERVADO, VENDIDO }`
  - `GET /relatorios/por-cidade` → `[{ cidade, total }]`
- **Swagger**
  - `/doc`

---

## Requisitos
- Node.js 18+
- Docker e Docker Compose (opcional, recomendado)
- MySQL 8 (local, Docker ou Testcontainers para testes)

---

## Variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
# Banco
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USERNAME=admin
DB_PASSWORD=admin
DB_DATABASE=housing_analist

# App
JWT_SECRET=troque-este-segredo
DB_SYNCHRONIZE=false
DB_LOGGING=false
```
---

## Como rodar com Docker Compose

```bash
$ docker compose up -d --build
# API: http://localhost:3000 | Swagger: /docs
# MySQL exposto em 3307 (ajuste no compose se necessário)
```
---

## Migrações (TypeORM)
```bash
# gerar (exemplo de nome da migração)
$ npm run migration:generate -- src/migrations/Init

# rodar
$ npm run migration:run
```
---

## Testes
```bash
$ npm run test:e2e
```
---

## Estrutura
```bash
src/
  entities/           # User, Empreendimento, Unidade, Favorito
  modules/
    auth/             # register/login/me + JWT strategy/guard
    unidades/         # listagem/detalhe + filtros/paginação
    favoritos/        # add/remove/list usuario
    relatorios/       # agregações por status e cidade
  main.ts             # bootstrap + Swagger
  app.module.ts
migrations/           # migrations TypeORM
test/                 # E2E + setup (Testcontainers)
docker-compose.yml
Dockerfile
```


