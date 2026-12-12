# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
This repository has no tags or releases yet; entries below are seeded from
git history headlines only (no invented backfill).

## [Unreleased]

### Added
- Structure wave (P0/P1 adapted to a declared placeholder repo): docs index,
  operations docs (backlog corrigendum + review, verification, env-baseline
  with the 18-key classification, aiox-runtime), architecture doc (destiny
  options A/B/C, Option A adopted), formal 2026-12-12 inventory/audit/review
  report, CHANGELOG, LICENSE, .editorconfig/.nvmrc/.gitattributes,
  `scripts/verify.mjs` structural gate (incl. placeholder guard), minimal
  tooling `package.json`, `.github/workflows/ci.yml`, `.github/dependabot.yml`.

### Fixed
- Default-branch confusion resolved with evidence: GitHub default was
  already `main`; local `origin/HEAD` symref refreshed; legacy `master`
  (ancestor, `51de872f157179fe0541b2c7948764fc8cb1dd58`) retired behind tag
  `archive/master-2026-12-12`.
- README rewritten as honest placeholder declaration (layout, counts,
  clickable estate-doc link); CONTRIBUTING now names `main` and the real
  verify gate; SECURITY supported-versions row names `main`.
- `.env.example` annotated as vendor template (own code uses zero vars).
- `.gitignore`: `.env.*` (except example), credential files, Python caches.
- `core-config.yaml` Windows settings (docker_mcp/coderabbit off).
- Removed untracked empty local `src/`/`test/` scaffold dirs.

### Known limitations (tracked in docs/operations/backlog.md)
- No product, tests, or lint exist by design (placeholder); verify is structural.
- 64 open Dependabot alerts in vendored manifests; triage pending.
- Final destiny (keep placeholder vs archive/absorb) is an open CEO decision
  at the next estate review (architecture options A/C).
