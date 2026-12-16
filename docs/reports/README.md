# Reports — aio.io (exceção declarada)

> **Exceção declarada (padrão estate, `repo-structure-standard.md` P0):**
> relatórios datados futuros entram aqui como `YYYY-MM-DD-<slug>.md`,
> imutáveis (nunca reescrever evidência antiga; acrescentar arquivo novo).

## Estado atual

- O relatório histórico `REVIEW-2026-12-12-INVENTORY-AUDIT.md` foi
  **removido da árvore por segurança** nos commits `437171d` e `e68438c`
  (2026-12-13, "security: remove internal audit report from public tree")
  e **não é restaurado aqui** — restaurá-lo reverteria a remoção de segurança.
- O conteúdo permanece recuperável no histórico git, para consulta interna
  pontual via `git show`, sem republicar na árvore de trabalho.
- Referências antigas a esse arquivo em `docs/README.md` e
  `docs/operations/backlog.md` foram anotadas como removidas da árvore,
  preservando a alegação histórica (ciclo `repo-maintainer` 2026-12-14).
- Este `README.md` é a exceção declarada que satisfaz o requisito P0
  "`docs/reports/` ou exceção declarada" até existirem reports novos
  em formato datado.
