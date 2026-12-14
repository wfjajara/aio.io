#!/usr/bin/env node
// Structural gate for aio.io — a declared placeholder repo (no own product
// code/tests by design; see docs/operations/verification.md). Zero deps.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
let failed = 0;

function ok(name, cond, detail = "") {
  console.log(`${cond ? "OK" : "FAIL"}  ${name}${detail ? ` - ${detail}` : ""}`);
  if (!cond) failed++;
}

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: "utf8", ...opts });
  return { status: r.status ?? 1, stdout: r.stdout || "", stderr: r.stderr || "" };
}

// 1) required files (P1 standard surface for a placeholder repo)
const required = [
  "README.md",
  "package.json",
  ".nvmrc",
  ".editorconfig",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "LICENSE",
  ".env.example",
  "scripts/verify.mjs",
  "docs/README.md",
  "docs/operations/backlog.md",
  "docs/operations/verification.md",
  "docs/operations/env-baseline.md",
  "docs/operations/aiox-runtime.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/reports/README.md",
  ".gitattributes",
  ".gitignore",
  ".github/CODEOWNERS",
  ".github/workflows/ci.yml",
  ".github/dependabot.yml",
];
for (const rel of required) ok(`exists ${rel}`, fs.existsSync(path.join(root, rel)));

// 2) placeholder guard: README must keep declaring the placeholder status
const readme = fs.existsSync(path.join(root, "README.md"))
  ? fs.readFileSync(path.join(root, "README.md"), "utf8")
  : "";
ok("README declares placeholder status", /placeholder/i.test(readme));

// 3) strict UTF-8 + living-docs mojibake guard
const livingDocs = [
  "README.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "docs/README.md",
  "docs/operations/backlog.md",
  "docs/operations/verification.md",
  "docs/operations/env-baseline.md",
  "docs/operations/aiox-runtime.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/reports/README.md",
];
const decoder = new TextDecoder("utf-8", { fatal: true });
for (const rel of livingDocs) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) continue;
  let text = null;
  try {
    text = decoder.decode(fs.readFileSync(p));
  } catch {
    text = null;
  }
  ok(`strict UTF-8 decode ${rel}`, text !== null);
  if (text !== null) ok(`no lost-accent mojibake in ${rel}`, !/[A-Za-z]\?[a-z]/.test(text));
}

// 4) relative links in docs/README.md must resolve (dead-link guard: the
//    index must never link a file removed from the public tree)
const docsIndexPath = path.join(root, "docs/README.md");
if (fs.existsSync(docsIndexPath)) {
  const docsIndex = fs.readFileSync(docsIndexPath, "utf8");
  const linkRe = /\]\(([^)\s]+)\)/g;
  let m;
  while ((m = linkRe.exec(docsIndex)) !== null) {
    const target = m[1];
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    const rel = target.split("#")[0];
    if (!rel) continue;
    ok(
      `docs/README.md link resolves: ${target}`,
      fs.existsSync(path.join(root, "docs", rel))
    );
  }
}

// 5) .env must exist only as an untracked local file, never in git
const trackedEnv = run("git", ["ls-files", "--", ".env"], { cwd: root });
ok(".env not tracked by git", trackedEnv.status === 0 && trackedEnv.stdout.trim() === "");

console.log("NOTE  placeholder repo: no product tests/lint/build by design (see docs/operations/verification.md)");
console.log(failed === 0 ? "\nALL OK" : `\n${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);
