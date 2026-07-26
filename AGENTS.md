# HiAgent Architect Kit Maintenance Rules

## Product boundaries

- This package is a HiAgent domain kit; do not copy or modify AlataFlow core.
- AlataFlow is the preferred process owner; Superpowers takes over only when AlataFlow is unavailable.
- Do not mix two process owners in the same task.
- Runtime files must not contain customer names, customer paths, or source-machine absolute paths.

## Skills

- Each Skill lives at `skills/<kebab-case>/SKILL.md`.
- Frontmatter may only include `name` and a trigger-style `description`.
- Keep the body concise; put long references in `references/` and templates in `templates/`.
- Before adding or changing behavior, write a failing test, then implement and re-test.

## HiAgent rules

- Python Code node entry must be `def handler(input=""):`.
- Unpack with `params = input if isinstance(input, dict) else {}`.
- Tests must call `handler({...})`.
- Unverified platform facts must be labeled `TBD (blocking)` or inference; never state them as confirmed support.

## Delivery and verification

Before commit, run:

```bash
npm test
npm run verify
```

After changing templates or generated plans, also run:

```bash
node bin/hiagent-architect.mjs validate-plan <plan.md>
```

Do not claim deployment or UAT passed unless a real HiAgent platform PoC was executed.

## Learned User Preferences

- When discussing Cursor session layout, stay on main chat + built-in Task subagents; do not expand into Orca / cross-engine orchestration unless explicitly asked.
- Inside Cursor, the main session is the default executor; subagents are only for context isolation, true read-only parallelism, intentional model switches, or independent review.
- Inside Cursor, roles follow task shape (explore / implement / review, optional debug); do not split by frontend/backend.
- When dispatching Cursor subagents, use concrete model names; review must use a different model than the Author; avoid vague labels like "fast model" / "strong coding".

## Learned Workspace Facts

- This repo is a standalone Git repository; remote is `https://github.com/AlataChan/hiagent-architect-kit` (default branch `main`).
- Cursor / Claude / Codex skills live in separate directories and are not one shared registry; a session may see multiple sets, but install and management remain independent.
- `~/.claude/CLAUDE.md` and `~/.codex/AGENTS.md` are readable but are not auto-injected into Cursor system prompts the way this repo's `AGENTS.md` is.
