# aio.io

**Status: placeholder declarado do espólio AIOX — sem produto executável.**
Repositório privado do espólio GitHub AIOX. Não há site, app, API ou código
próprio neste repo (0 linhas de código próprio rastreadas): o nome é
identidade reservada, não um produto. Ver
[`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) para
as opções de destino avaliadas (A/B/C) e o plano adotado.

Papel no espólio e arquitetura: ver `docs/architecture/github-estate-architecture.md`
no repositório [**wfjajara/aio-framework**](https://github.com/wfjajara/aio-framework)
(aquele documento propõe — ADRs ainda em estado Proposed — arquivar/absorver
este repo; a decisão segue aberta, ver ARCHITECTURE.md).

## Layout (honesto)

| Área | Conteúdo |
|---|---|
| `docs/operations/backlog.md` | Backlog vivo (inclui corrigendum da revisão 2026-12-12) |
| `README.md`, `SECURITY.md`, `CONTRIBUTING.md`, `.github/CODEOWNERS` | Docs de governança do sweep do espólio |
| `.aiox-core/` (1.191 arquivos) + `.claude/`, `.agents/`, ... (321) | Runtime AIOX vendorizado pelo installer — **não é produto deste repo**; não editar à mão (ver [`docs/operations/aiox-runtime.md`](docs/operations/aiox-runtime.md)) |
| `.aiox-core/scripts/diagnostics/health-dashboard/` | Ferramenta de diagnóstico do framework (Vite/React) — **não é "o site"**; não confundir |
| `src/`, `test/` | Não existem (vazios locais removidos em 2026-12-12; nunca foram rastreados nem decididos) |

## Verificação

```bash
npm run verify    # gate estrutural: estrutura + encoding + .env fora do git
```

Não há testes/lint/build de produto — não há produto. O gate acima é o
"teste" deste placeholder; CI roda o mesmo gate (`.github/workflows/ci.yml`).

## Documentação

- [Docs index](docs/README.md) · [Backlog](docs/operations/backlog.md) ·
  [Verification](docs/operations/verification.md) ·
  [Env baseline](docs/operations/env-baseline.md) ·
  [AIOX runtime](docs/operations/aiox-runtime.md)
- [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) ·
  [Security (reporte)](SECURITY.md)
