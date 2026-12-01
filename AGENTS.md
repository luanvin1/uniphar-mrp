# Project Guidance

## User Preferences

- Interface em português do Brasil.
- Layout desktop-first, responsivo para tablets.
- Paleta corporativa discreta: azul-marinho, branco e cinza.
- Dados reais e persistidos; o sistema começa vazio, sem dados de demonstração.
- Acesso somente para usuários internos aprovados por um administrador.

## Accepted Requirements

[Filled after each deployed build — what the user asked for and the build delivered]

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- OQL auto-derive needs IntValue for Timestamp=Int and a custom <Type>Value module for variant fields like ProdutoStatus.
- OQL TableAuth has no approved-users level; enforce approved-user reads in typed list methods guarded by requireApproved.
- Enhanced Migration with check-limit 1: fold pending migrations into the newest file and delete older ones so mops check-stable passes.
- Cadastros pages default-export a component; the router imports them as default from @/pages/cadastros/*.
- Mount a single sonner <Toaster> in App.tsx; page tasks should only import { toast } from sonner.
