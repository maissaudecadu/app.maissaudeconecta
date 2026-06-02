# Mais Saúde Conecta SaaS

Plataforma operacional para gestão da Mais Saúde Conecta.

## Objetivo

Centralizar e automatizar a operação de:

- Clientes PF;
- Empresas PJ;
- Beneficiários e dependentes;
- Agentes e canais comerciais;
- Cobranças e inadimplência;
- Comissões de adesão e recorrência;
- Auditoria;
- Inconsistências operacionais;
- Integração Asaas;
- Dashboards gerenciais.

## Stack

- Next.js
- TypeScript
- PostgreSQL
- Prisma
- Zod
- Asaas API/Webhooks

## Como rodar localmente

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run db:seed
npm run dev
```

## Status da construção

Esta entrega corresponde à Sprint 2: base funcional com telas administrativas, APIs CRUD iniciais, regras de domínio, seed, auditoria e documentação.
