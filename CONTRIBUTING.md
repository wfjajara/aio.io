# Contribuindo

- Branches curtas a partir de `main` (`feat/<slug>` ou `fix/<slug>`); PRs pequenos e com prazo.
- Nunca commite segredos, tokens ou arquivos `.env`.
- Rode o gate local antes de abrir o PR: `npm run verify` (estrutura + guards; este repo é placeholder sem produto — não há testes/lint de produto). Node oficial de tooling: 24 (`.nvmrc`).
- Merge somente com checks verdes (revisão manual explícita do mantenedor + `npm run verify` verde local). Não edite manualmente o runtime vendorizado (`.aiox-core/`, `.agents/`, `.claude/` etc.) — ver `docs/operations/aiox-runtime.md`.
