# Spec 001 — Site Separado de Beta Test do IpêBook

## Contexto do Cofre (`obsidian-mind`)
- Referência principal: `work/active/IpeBook.md`, `reference/Blueprint de Novo Projeto.md`, `reference/Guia de Stacks e Arquiteturas.md`, `brain/Regras de Engenharia.md`.
- Links oficiais extraídos de `~/Projetos/IPEBOOK_/src/view/playStore.ts` e textos/imagens de `~/Projetos/IPEBOOK_/src/view/beta/`.

## Objetivo
Oferecer uma landing page dedicada e de alto impacto visual (inspirada em `crz.studio`, usando a paleta oficial do IpêBook) para guiar novos testadores de Piripiri-PI no fluxo direto de entrada no Beta Fechado Android da Google Play.

## Escopo
- **Incluído:**
  - Hero editorial com tipografia expressiva, canvas atmosférico interativo (pétalas/bokeh de ipê em movimento suave, respeitando `prefers-reduced-motion`), e CTA direto.
  - Fluxo direto em 3 etapas com marcação de progresso local (`localStorage`) e links oficiais: Grupo de Testadores → Aceite Google Play → Download Play Store.
  - Guia visual interativo com os 4 prints anotados (`passo-1.png` a `passo-4.png`) e ampliação em modal/lightbox acessível.
  - Blocos de proposta de valor do IpêBook (Troca/Venda/Doação, Encontros em Piripiri via QR Code, Leitores Fundadores).
  - Exportação estática (`output: "export"`) compatível com Cloudflare Pages.
- **Fora de Escopo:**
  - Autenticação Google OAuth ou formulário de cadastro no Supabase (fluxo 100% direto).

## Critérios de Aceite
1. `npm run typecheck`, `npm run test` e `npm run build` passam sem erros.
2. Todos os 3 links oficiais do beta estão corretos e acessíveis em novas abas com `rel="noopener noreferrer"`.
3. Layout responsivo (mobile 360px até desktop 1440px+) sem overflow horizontal e com suporte a `prefers-reduced-motion`.
