# ADR 0001 — Next.js Static Export com Direção Editorial crz.studio e Paleta IpêBook

- **Data:** 2026-12-10
- **Status:** Aceito

## Contexto
O IpêBook precisa de um site separado exclusivo para onboarding do Beta Fechado Android na Google Play, com fluxo direto (sem login/OAuth) e estética de estúdio inspirada em `crz.studio`, mantendo as cores da marca IpêBook.

## Decisão
1. **Next.js 15 (App Router, TypeScript, `output: "export"`):** atende ao pedido do usuário por Next.js e gera bundle estático em `out/` pronto para hospedagem imediata (ex.: Cloudflare Pages).
2. **Estética CRZ + Paleta IpêBook:** fundo escuro orgânico de alto contraste (`#0D140F` / `#131C15` derivado do verde folhagem profundo) combinado com papel pólen (`#FCFAF5`), ouro ipê (`#F5B718`), verde folhagem (`#2B6334`) e couro (`#58331F`), tipografia editorial grande, grade estruturada, numeração de seções e canvas interativo leve.
3. **Sem dependências pesadas de 3D:** uso de Canvas 2D nativo otimizado + CSS transitions para manter o bundle leve e fluido em celulares Android de entrada em Piripiri.

## Consequências
- Carregamento rápido e zero dependência de servidor Node em produção.
- Fácil manutenção e sincronização futura com `~/Projetos/IPEBOOK_`.
