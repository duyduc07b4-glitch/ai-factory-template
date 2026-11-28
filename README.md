# ai-factory-template

**A starter template for letting AI write your code — inside guardrails the machine enforces, so it can't go wrong quietly.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)
![Gates](https://img.shields.io/badge/gates-lint%20%7C%20types%20%7C%20layers%20%7C%20tests-brightgreen)

Most "AI coding" setups fail the same way: you write ever-longer prompt files begging the model to follow your architecture, and it still imports the database layer into your UI the moment you stop watching. This template takes the opposite approach, based on the method in Lauren Tan's talk *"All Code Is Slop (Except Mine)"*:

> **Don't teach the AI with reminders. Build an environment where the wrong move is impossible.**

Every rule that a machine can check lives in a machine: ESLint, strict TypeScript, dependency-cruiser, tests, git hooks, and CI. The human-written guide (`AGENTS.md`) keeps only what machines can't know — business context. And every time the AI makes a new kind of mistake, you don't scold it: you turn that mistake into a new automated rule, so it can never happen twice.

## What's inside

### 1. A 3-layer architecture with enforced boundaries

```
src/
  ui/        Handles requests, calls the domain. Must NOT touch infra directly.
  domain/    Pure business logic + port definitions (ports.ts).
             Must NOT import ui/infra, read process.env, or call setTimeout.
  infra/     Implements the ports: DB, external APIs, scheduler
             (the only place setTimeout is allowed).
  main.ts    The single assembly point that wires the layers together.
```

These boundaries are not a wiki convention — `dependency-cruiser` and ESLint fail the build the moment an import crosses them, and red CI cannot merge.

### 2. Four gates, one command

```bash
npm install
npm run check          # lint → typecheck → depcruise → test
npm run test:coverage  # plus the domain coverage gate (≥ 80%)
```

| Gate | Tool | What it blocks |
|---|---|---|
| Code rules | ESLint (`eslint.config.js`) | Banned APIs (e.g. stray `setTimeout`), `process.env` reads in the domain… |
| Types | TypeScript `strict` (`tsconfig.json`) | Type errors, null/undefined leaking through |
| Layer boundaries | dependency-cruiser (`.dependency-cruiser.cjs`) | Wrong-direction imports (ui→infra, domain→infra), circular imports |
| Behaviour | Vitest + 80% domain coverage threshold | Wrong business logic, new features without tests |
| Before commit | husky + lint-staged | Unchecked code slipping into git |
| On pull request | GitHub Actions (`.github/workflows/ci.yml`) + evidence PR template | Merging while red — or without proof |

Every rule's error message tells you (and the AI) how to do it correctly, so a failed gate is also the documentation.

### 3. An evidence-based PR workflow

Reviewers stop reading every line and start checking **evidence**: the PR template requires green checks plus proof the code actually ran (test output, screenshots, recordings). The template ships in `.github/pull_request_template.md`.

### 4. A sample AI team (Claude Code)

A ready-made 3-agent crew with a coordinator, so you can watch the factory pattern work end to end:

- `CLAUDE.md` — the shared playbook: workflow order and handoff contracts between agents.
- `.claude/agents/ke-hoach.md` — the **planner** (read-only tools): breaks work into steps.
- `.claude/agents/viet-code.md` — the **coder**: implements, but is forbidden from loosening any lint/architecture rule to make code pass.
- `.claude/agents/kiem-tra.md` — the **reviewer** (no edit/write tools): inspects and reports, never fixes.

Open the folder in Claude Code, hand it a large task, and the coordinator calls the right specialist in the order `CLAUDE.md` defines. A good first try: *"add a discount feature to orders"* — the worked example is documented in `CLAUDE.md`.

## The most important habit: mistakes become rules

When the AI (or a human) makes a new kind of error:

1. Fix the error.
2. Forge it into a rule:
   - Wrong-direction import → add a rule to `.dependency-cruiser.cjs`.
   - Misused API → add a `no-restricted-syntax` / `no-restricted-imports` entry in `eslint.config.js`, with a `message` explaining the right way.
   - Wrong logic → add a test in `src/domain/*.test.ts` that catches exactly that case.
3. Run `npm run check` — and verify the new rule actually catches the old bug (temporarily restore the buggy code, watch the gate go red, then fix it back).

The factory gets tidier on its own, one mistake at a time.

## Adapting it to your project

- Rename or re-meaning the three layers to fit your domain; keep the one-way dependency principle.
- Add your own bans by copying an existing `no-restricted-syntax` block and changing the selector.
- Not using TypeScript? The method still applies: keep dependency-cruiser, CI, and the evidence PR template.

## Documentation

- This file — the product overview.
- [`README.vi.md`](README.vi.md) — full guide in Vietnamese.
- [`AGENTS.md`](AGENTS.md) — the deliberately short agent guide (only what machines can't check).
- [`CLAUDE.md`](CLAUDE.md) — the AI-team coordination playbook with a worked example.

## What this template is not

- Not a framework or a library: it is a starting skeleton with working gates;
  the sample Order module exists to prove the gates bite, not to be reused.
- Not a guarantee: the gates catch the mistake classes they encode. New
  mistake classes still need a human (or an agent) to notice them once and
  turn them into a new rule.
- Not tool-agnostic out of the box: the gates are wired for TypeScript +
  ESLint + dependency-cruiser + Vitest; other stacks keep the method and
  re-implement the checks.

## License

MIT — see [LICENSE](LICENSE).
