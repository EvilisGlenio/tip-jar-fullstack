# TipJar - Full-Stack Monorepo

Um monorepo full-stack com **NestJS** (backend), **Next.js** (frontend) e **PostgreSQL**.

## 📋 Estrutura do Projeto

```
tipjar-monorepo/
├── apps/
│   ├── backend/        # NestJS API
│   └── frontend/       # Next.js App
├── packages/           # Pacotes compartilhados (futuro)
├── docker-compose.yml  # PostgreSQL + pgAdmin
├── pnpm-workspace.yaml # Config do monorepo
└── .env.example        # Template de variáveis de ambiente
```

## 🚀 Começar Rápido

### Pré-requisitos

- Node.js 18+
- pnpm (já instalado)
- Docker & Docker Compose

### 1. Copiar arquivo `.env`

```bash
cp .env.example .env
```

### 2. Iniciar PostgreSQL

```bash
pnpm postgres:up
```

Acesse **pgAdmin** em: http://localhost:5050 (admin@example.com / admin)

### 3. Iniciar Backend (NestJS)

```bash
pnpm -F backend start:dev
```

Backend disponível em: **http://localhost:3001**

- Health Check: `GET http://localhost:3001/health`

### 4. Iniciar Frontend (Next.js)

Em outro terminal:

```bash
pnpm -F frontend dev
```

Frontend disponível em: **http://localhost:3000**

### 📊 Verificação

1. Abra: http://localhost:3000
2. Veja se a página mostra ✅ "Connected" com status do backend
3. Se aparecer ❌ "Connection Error", verifique se o backend está rodando

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento (todos em paralelo)
pnpm dev

# Build
pnpm build

# Lint
pnpm lint

# PostgreSQL
pnpm postgres:up    # Iniciar
pnpm postgres:down  # Parar
pnpm postgres:logs  # Ver logs
```

## 🏛️ Arquitetura

### Backend (NestJS)

- **Porta**: 3001
- **Database**: PostgreSQL (TypeORM)
- **Middlewares**: CORS habilitado para frontend
- **Endpoints**:
  - `GET /health` - Health check

### Frontend (Next.js)

- **Porta**: 3000
- **Framework**: React 19 + Next.js 15
- **Styling**: Tailwind CSS
- **Client API**: Funções fetch customizadas em `lib/api.ts`

### Database (PostgreSQL)

- **Host**: localhost
- **Port**: 5432
- **Database**: tipjar_db
- **User**: tipjar_user
- **Tools**: pgAdmin em http://localhost:5050

## 📚 Próximos Passos

- [ ] Adicionar autenticação (JWT)
- [ ] Criar endpoints CRUD para usuários
- [ ] Implementar validações com DTOs
- [ ] Adicionar testes (Jest)
- [ ] Setup CI/CD
- [ ] Documentação Swagger

## 🔗 Recursos

- [NestJS Docs](https://docs.nestjs.com)
- [Next.js Docs](https://nextjs.org/docs)
- [TypeORM Docs](https://typeorm.io)

## 📄 Licença

ISC
