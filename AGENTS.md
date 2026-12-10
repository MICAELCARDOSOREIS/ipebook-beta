# AGENTS.md — IpêBook Beta

## Regras do Projeto
- **Idioma:** Toda documentação, specs, ADRs, UI e commits em **português (PT-BR)**.
- **Branches:** Desenvolver em `develop` (ou feature branches a partir de `develop`); nunca commitar direto em `main`.
- **Escopo:** Site estático de fluxo direto (sem backend/login obrigatório). Links oficiais centralizados em `src/lib/betaLinks.ts`.
- **Fonte Única de Verdade:** Consultar o cofre `~/Documentos/obsidian-mind` antes de alterações estruturais.

## Comandos de Verificação
- `npm run typecheck`
- `npm run test`
- `npm run build`
