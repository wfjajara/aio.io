# Backlog operacional - aio.io

Documento vivo de pendencias (padrao P1 do `aio-setup-playbook/aiox/repo-structure-standard.md`).
Criado pelo ciclo diario `repo-maintainer` em 2026-12-12 (correcao documental segura, sem mudanca de produto).

## Daily inspection 2026-12-12 (repo-maintainer)

- Inspected: branch `main` sync 0/0 com `origin/main`, working tree clean, sem stash/conflitos, `.env` nao rastreado, ultimo commit `027dacc`.
- **ALTA - default branch dividido**: `origin/HEAD` aponta para `master` (`51de872`), enquanto o trabalho ativo esta em `main` (`027dacc`, 1 commit a frente de `master`; `git rev-list --left-right --count main...master` = `1/0`). Impacto: branch default/PR-base confuso no GitHub. Correcao exige decisao do CEO (definir default = `main` e aposentar `master`); **nao** executada automaticamente.
- **MEDIA - estrutura P0/P1 ausente**: sem `docs/README.md`, `docs/operations/*` (alem deste arquivo), `CHANGELOG.md`, `LICENSE`, `.editorconfig`, `.nvmrc`, `scripts/verify.*` e workflow de CI. Estruturacao em onda propria, um repo por vez, com aprovacao do CEO.
- **BAIXA**: dezenas de branches remotas Dependabot antigas sinalizadas; limpeza/merge exige aprovacao explicita por branch.

## Pendente

- [x] **ALTA** Default branch: resolvida em 2026-12-12 — o default no GitHub **ja era `main`** (premissa da inspecao diaria estava stale: so o symref local `origin/HEAD` apontava p/ `master`; refresh via `fetch --prune` + `set-head`). Branch `master` (ancestral, `51de872f157179fe0541b2c7948764fc8cb1dd58`) aposentada com tag `archive/master-2026-12-12` preservando o SHA.
- [x] **MEDIA** Onda de estruturacao P0/P1 adaptada (CEO autorizou 2026-12-12): placeholder declarado + docs index/operations/architecture, CHANGELOG, LICENSE, .editorconfig/.nvmrc/.gitattributes, `scripts/verify.mjs`. Ver corrigendum/revisao abaixo.
- [ ] **BAIXA** Triar branches Dependabot remotas antigas (sem delecao automatica).

## Corrigendum 2026-12-12 (revisao multi-lente — nao reescreve a inspecao acima)

- HEAD real a leitura: `eae5bb4` (o proprio commit do backlog), nao `027dacc`; `main...master` = `2/0`, nao `1/0`.
- Default no GitHub ja era `main` (API + `ls-remote --symref`); o item ALTA original superestimava o problema. Remanescente real (aposentar `master`) executado com tag de archive.
- Branches Dependabot remotas: exatamente 10 do health-dashboard vendorizado (+5 manifests do topo em 2026-12-12 = 15 PRs abertos), nao "dezenas" genericas.

## Revisao multi-lente 2026-12-12 (raio-x)

- Inventario/auditoria/revisao em `docs/reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md`; plano (Opcoes A/B/C) em `docs/architecture/ARCHITECTURE.md`. (Anotacao 2026-12-14: o relatorio foi removido da arvore publica por seguranca em 2026-12-13 — commits `437171d`/`e68438c`; nao restaurado; ver excecao declarada em `docs/reports/README.md`.)
- **Discovery principal:** zero codigo proprio; repo placeholder do espólio com runtime vendored completo. Decisao adotada: **Opcao A** (placeholder declarado, congelar vendored) com gatilho de sunset p/ Opcao C na proxima revisao do espólio (o doc do espólio em `aio-framework` propoe arquivar — ADRs Proposed, decisao aberta do CEO).
- Corrigido: symref local refresh, `master` aposentada c/ tag, dirs vazios `src/`/`test/` removidos (locais, nao rastreados), `.gitignore` de credenciais/Python, `.env.example` anotado como vendor (18 chaves classificadas em env-baseline; 4 sem uso algum), gate estrutural `npm run verify` + `ci.yml`, Node 24 (tooling), `dependabot.yml` agrupado, `.gitattributes`/`.editorconfig`, `core-config.yaml` Windows, README honesto (placeholder, layout, nao-produto health-dashboard), CONTRIBUTING com gate real, SECURITY nomeando `main`.
- **Dependabot (externa):** 15 PRs sobrepostos (majors tar/glob no runtime vendored); audit fix nao-breaking do health-dashboard em commit proprio. Triagem explicita pendente.
- **Decisoes CEO:** destino do repo na revisao do espólio (Opcao A x C; ADR do doc externo); plano p/ protection/secret-scanning; LICENSE definitiva; poda do `.env.example` vs manter anotado.

## Estado atual

- 2026-12-13: gate estrutural `scripts/verify.mjs` existe e esta verde local (ver secao Pendente). A linha "nenhum teste/verify disponivel" abaixo e historica (2026-12-12), nao o estado corrente.
- 2026-12-14: correcao documental segura em branch `docs/reports-exception-2026-12-14` (excecao declarada em `docs/reports/README.md` + refs anotadas + gate endurecido); merge aguarda aprovacao explicita do CEO — nao declarar merged sem evidencia.

## Baseline (historica, 2026-12-12)

- 2026-12-12: inspecao somente-leitura + este backlog. Nenhum teste/verify disponivel no repo (finding MEDIA acima); nenhuma logica de produto alterada. (Superado pela onda de estruturacao do mesmo dia — ver Estado atual.)

## Registro 2026-12-13 (onda estate - manutencao)

- [x] **Secret scanning + push protection + Dependabot security updates habilitados** no GitHub (security_and_analysis = enabled nos tres) e Dependabot alerts ativados - ver padrao em aio-setup-playbook/aiox/repo-structure-standard.md (secao seguranca de repositorio).
- [x] **PRs draft obsoletos de 2026-11-27 fechados como superseded** quando aplicavel (conteudo ja incorporado em main); nenhum merge forcado.
- [x] **Correcoes seguras desta onda** aplicadas e verificadas localmente (verify ALL OK onde existe).

## Registro 2026-12-14 (repo-maintainer — ciclo diario)

- [x] **MEDIA corrigida em branch (link morto pos-remocao de seguranca):** `docs/README.md` linkava `reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md`, removido da arvore publica por seguranca (`437171d`/`e68438c`, 2026-12-13) sem excecao declarada nem anotacao das refs. Criada a excecao declarada `docs/reports/README.md` (sem restaurar o conteudo), refs em `docs/README.md` e neste backlog anotadas preservando a alegacao historica, entrada correspondente em `CHANGELOG.md`.
- [x] **Gate endurecido na classe corrigida:** `scripts/verify.mjs` agora exige `docs/reports/README.md`, decodifica o arquivo como doc viva e falha em link relativo morto em `docs/README.md` (baseline 2026-12-14 era `ALL OK` cega a essa classe; plantas negativas registradas no relatorio diario do playbook).
- [ ] **Pendente (externo):** merge do PR desta branch exige aprovacao explicita do CEO (padrao estate). Mesmo padrao de link morto/excecao ausente observado em `ai-business-studio` e `autonomous-genesis-network` (neste ultimo ja ha sessao paralela em worktree) — replicacao um repo por vez, nao automatica.
