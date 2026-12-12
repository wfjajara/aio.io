# Architecture — aio.io

Documento vivo de arquitetura. Decisoes datadas ficam em
`docs/reports/`; este arquivo descreve o estado atual, as opcoes de
destino avaliadas e o plano adotado.

## O que o repo e (realidade verificada)

Um **placeholder declarado do espólio AIOX**: repositorio privado com
identidade/nome reservado (`aio.io`) e zero codigo proprio — 5 docs autorais
(~52 linhas) + runtime AIOX vendorizado completo (1.191 + 321 arquivos).
A intencao documentada dentro do repo e "espólio", nao produto. O
documento de arquitetura do espólio (em `wfjajara/aio-framework`, snapshot
2026-12-10) descreve este repo como vazio/candidato a arquivar, com ADRs
ainda em estado Proposed — ou seja: **o destino final esta aberto por
decisao do CEO**, e qualquer estruturacao nao pode fingir que ele ja existe.

## Opcoes de destino avaliadas (raio-x 2026-12-12)

| Opcao | Resumo | Veredito |
|---|---|---|
| **A — Placeholder declarado** | Manter o repo como identidade reservada do espólio, congelando o vendored como esta; verdade documental explicita. | **Adotada.** Unica fiel a intencao dentro do repo; reversivel; zero invencao. |
| B — Bootstrap de produto/site aio.io | Criar site/app a partir do nome. | Rejeitada: intencao inferida so do nome; sem PRD/brief/story/ADR; contradiz o README. Exige definicao de produto antes de qualquer codigo. |
| C — Consolidar no repo do espólio e arquivar | Migrar os 5 docs ao repo-irmao e aposentar este (com tag de volta). | Gatilho de sunset da Opcao A: executar na proxima revisao do espólio se nao surgir intencao de produto. Depende de decisao no repo externo. |

## Plano adotado (fases reversiveis)

- **Fase 0 — Decisao registrada + verdade documental (aplicada 2026-12-12):**
  placeholder declarado no README/docs; `master` aposentada com tag
  `archive/master-2026-12-12` (default remoto ja era `main`; symref local
  refrescado); estrutura P0/P1 documental; gate estrutural `npm run verify`.
- **Fase 1 — Higiene continua:** triagem Dependabot do vendor em ciclos
  proprios (majors so com teste); poda do `.env.example` somente com o
  destino decidido.
- **Fase 2 — Gatilho de destino (proxima revisao do espólio):** se surgir
  PRD/ADR aprovado p/ um produto aio.io → Opcao B nasce de `main` com
  testes desde o primeiro commit. Se nao houver intencao em horizonte
  definido → executar a Opcao C (migrar docs, arquivar com tag de volta).

## Invariantes a preservar

- Nenhum produto e inventado a partir do nome sem PRD/ADR aprovado.
- Nenhum segredo em repo (template `.env.example` permanece sem valores).
- Runtime vendored nao se edita a mao; espelhos sao gerados de `.aiox-core`.
- Branches historicas so se aposentam com SHA/tag registrado (modelo
  `archive/master-2026-12-12`).
