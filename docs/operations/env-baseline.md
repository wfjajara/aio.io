# Environment baseline — aio.io

Fonte unica de ambiente deste repo. O `.env.example` anotado aponta para ca.

## Codigo proprio

**Usa zero variaveis de ambiente** — nao ha codigo proprio. O `.env.example`
e o template generico do installer AIOX AioX 5.4.1, mantido anotado (nao
podado nesta onda): as chaves sao referenciadas apenas por arquivos
vendorizados/espelhados, nunca por conteudo proprio.

## Classificacao das 18 chaves do template (censo 2026-12-12)

| Grupo | Chaves |
|---|---|
| Referenciadas pelo vendor (tooling AIOX local) | `DEEPSEEK_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `EXA_API_KEY`, `GITHUB_TOKEN`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RAILWAY_TOKEN`, `VERCEL_TOKEN`, `NODE_ENV`, `OPENROUTER_API_KEY` (1 ref), `CLICKUP_API_KEY` (1 ref), `N8N_API_KEY` (1 ref) |
| Zero referencias em arquivos rastreados | `CONTEXT7_API_KEY`, `N8N_WEBHOOK_URL`, `SENTRY_DSN`, `AIOX_VERSION` |

Poda do template (remover nao usadas) fica como decisao: refs do vendor
mudam a cada install; manter anotado e mais seguro ate o destino do repo
ser decidido (Opcao A x C em `docs/architecture/ARCHITECTURE.md`).

## Arquivos locais

- `.env` — local, **gitignored** (o verify falha se rastreado). Hoje so tem
  os defaults nao-secretos do template (`NODE_ENV`, `AIOX_VERSION`).
- `.env.example` — template de vendor anotado; sem valores reais.
