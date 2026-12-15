# coffeeshop

Sistema de pedidos para cafeteria com catálogo de produtos, identificação de clientes, sacola de compras e gerenciamento de pedidos.

## Tecnologias usadas

- **Framework:** Next.js 14 (App Router) + React 18
- **Linguagem:** JavaScript (sem TypeScript)
- **Estilização:** Tailwind CSS (`tailwind.config.mjs`, `src/app/globals.css`)
- **Banco/ORM:** Prisma ORM + SQLite no desenvolvimento (`prisma/schema.prisma`); PostgreSQL possível em produção
- **Validação:** Zod (`src/lib/validations.js`)
- **Backend/mutações:** Server Actions (`"use server"` em `src/actions/*.js`)
- **Leitura de dados:** React Server Components (consultas Prisma diretamente nas páginas/layouts)
- **Gerenciamento de estado:** sem store global (Redux/Zustand/Context); estado local de UI com React (`useState`, `useFormState`, `useFormStatus`) e estado de negócio persistido no banco (sacola/pedidos) + sessão em cookie
- **Sessão/auth:** cookie HTTP-only assinado (HMAC) para identificação do cliente por nome/telefone (`src/lib/session.js`)
- **Rotas:** App Router (`src/app`) com route groups `(public)` e `(admin)`, rotas dinâmicas `[id]`, páginas públicas/admin
- **Layouts:** layout raiz (`src/app/layout.js`) + layouts aninhados (`src/app/(public)/layout.js`, `src/app/(admin)/admin/layout.js`)
- **Fontes/imagens:** `next/font` (Inter, Playfair Display) e `next/image` (imagens remotas configuradas em `next.config.mjs`)
- **Ícones:** componentes SVG próprios (`src/components/ui/icons.js`, estilo Lucide)
- **Qualidade:** ESLint (`next/core-web-vitals`)
- **Infra:** Docker + Docker Compose (`Dockerfile`, `docker-compose.yml`)

## Como executar

### Docker

```bash
docker compose up --build
```

### Local

```bash
npm install
npx prisma migrate dev
npm run dev
```
