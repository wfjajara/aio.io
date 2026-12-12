# Backlog operacional - aio.io

Documento vivo de pendencias (padrao P1 do `aio-setup-playbook/aiox/repo-structure-standard.md`).
Criado pelo ciclo diario `repo-maintainer` em 2026-12-12 (correcao documental segura, sem mudanca de produto).

## Daily inspection 2026-12-12 (repo-maintainer)

- Inspected: branch `main` sync 0/0 com `origin/main`, working tree clean, sem stash/conflitos, `.env` nao rastreado, ultimo commit `027dacc`.
- **ALTA - default branch dividido**: `origin/HEAD` aponta para `master` (`51de872`), enquanto o trabalho ativo esta em `main` (`027dacc`, 1 commit a frente de `master`; `git rev-list --left-right --count main...master` = `1/0`). Impacto: branch default/PR-base confuso no GitHub. Correcao exige decisao do CEO (definir default = `main` e aposentar `master`); **nao** executada automaticamente.
- **MEDIA - estrutura P0/P1 ausente**: sem `docs/README.md`, `docs/operations/*` (alem deste arquivo), `CHANGELOG.md`, `LICENSE`, `.editorconfig`, `.nvmrc`, `scripts/verify.*` e workflow de CI. Estruturacao em onda propria, um repo por vez, com aprovacao do CEO.
- **BAIXA**: dezenas de branches remotas Dependabot antigas sinalizadas; limpeza/merge exige aprovacao explicita por branch.

## Pendente

- [ ] **ALTA** Decidir default branch (`main` vs `master`) e destino da branch perdedora (CEO).
- [ ] **MEDIA** Onda de estruturacao P0/P1/P2 conforme `repo-structure-standard.md` (CEO agenda; nao forcado neste ciclo).
- [ ] **BAIXA** Triar branches Dependabot remotas antigas (sem delecao automatica).

## Baseline

- 2026-12-12: inspecao somente-leitura + este backlog. Nenhum teste/verify disponivel no repo (finding MEDIA acima); nenhuma logica de produto alterada.
