# AIOX runtime policy — aio.io

- **Versao instalada:** 5.4.1 (`project-development`), instalada em
  2026-12-11 pelo commit `51de872` (`.aiox-core/version.json`).
- **Fonte:** Synkra AIOX (`aiox-core install --quiet --merge`).
- **Modelo:** snapshot copiado — 1.191 arquivos em `.aiox-core/` + 321
  espelhos de agentes (`.claude/`, `.agents/`, `.codex/`, `.cursor/`,
  `.gemini/`, `.antigravity/`, `.kimi/`, `.github/agents/`). Drift ja
  observado entre espelhos (`.agents/skills` × `.claude/skills`: 16 de 87
  diferem) — fonte unica declarada: `.aiox-core`; espelhos sao gerados,
  nao editar a mao.
- **Politica:** nao editar manualmente artefatos gerados do runtime;
  atualizar via AIOX. Conteudo proprio vai em `docs/`, `scripts/`,
  `.github/workflows/`.
- **Excecao L3 padronizada (2026-12-12):** flags do `core-config.yaml` para
  este Windows — `docker_mcp: false`, `coderabbit_integration: false`
  (mesmo padrao dos demais repos AIO).
- **Verificacao:** `type .aiox-core\version.json` (Windows) / conferir
  `version` e `mode`.
- **Deps do snapshot:** `.aiox-core` (26 alertas no GitHub) e
  health-dashboard (38) sao escopo vendor — remediacao via upgrade do
  snapshot ou PRs Dependabot triados (`dependabot.yml` agrupado criado
  nesta onda), nao edicao manual de lock sem teste. Nao ha manifesto de
  produto na raiz.
- **Nota de destino:** com a Opcao A adotada (placeholder), o runtime
  vendored permanece como esta; se a Opcao C (consolidar/arquivar) for
  executada na revisao do espólio, este repo inteiro sai de cena com a
  tag `archive/master-2026-12-12` como referencia historica.
