# Verification — aio.io

## Comandos

```bash
npm run verify              # gate estrutural (estrutura + encoding + higiene git)
node scripts/verify.mjs     # equivalente direto
```

## O que o verify cobre

- Arquivos obrigatorios do padrao P1 existem.
- Guard de placeholder: o README mantem a declaracao de status (sem isso,
  o repo vira ambiguo de novo — foi o achado C1 da auditoria).
- Docs vivas decodificam em UTF-8 estrito e sem mojibake de acento perdido.
- `.env` nao rastreado pelo git.

## O que o verify NAO cobre (honesto)

- Testes/lint/build de produto: **nao existem** — nao ha codigo proprio.
  Qualquer afirmacao de "checks verdes de produto" seria ficcao (era o
  estado do CONTRIBUTING antes desta onda).
- O health-dashboard vendorizado em `.aiox-core/` e ferramenta do framework,
  nao este repo; nao e buildado/testado pelo gate.
- CI remota custom: workflow criado nesta onda; nao reportar "CI verde"
  sem run executada observada.

## Baseline registrada

- 2026-12-12 (raio-x): 1.519 arquivos rastreados, todos UTF-8 estrito valido
  (0 BOM, 0 mojibake em bytes); index uniformemente LF. Runtime oficial de
  tooling: Node 24 (`.nvmrc`).
- Apos a onda: `master` aposentada (tag `archive/master-2026-12-12` =
  `51de872f157179fe0541b2c7948764fc8cb1dd58`); default remoto ja era `main`.
- 2026-12-13 (organizacao repo-a-repo): verify required completo (incl. `.gitattributes`/`.gitignore`/`CODEOWNERS`), `engines.node` alinhado ao pin 24 do `.nvmrc`, CI sem filtro `paths:`; `node scripts/verify.mjs` ALL OK local (HEAD base `277c20a`).
