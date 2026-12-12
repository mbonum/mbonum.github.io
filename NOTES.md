# pnpm audit fix — DONE (2026-12-11)

## Outcome
- `pnpm audit` → **No known vulnerabilities found** (was 33: 5 critical, 11 high, 16 moderate, 1 low)
- `pnpm build` → passes (all routes prerendered)
- `eslint app components lib scripts` → clean
- Original two errors resolved:
  1. `globalPackagesConfig` WARN — gone: `packageManager` bumped to `pnpm@12.29.0` (needs ≥12.22.0)
  2. `--fix` ERR — gone: pnpm 12 accepts bare `--fix`; used `--fix=update` then `--fix=override`

## Changes (uncommitted — review with `git diff`)
- `package.json`: `packageManager` → `pnpm@12.29.0`; dep ranges bumped by `--fix=update`
  (react/react-dom ^19.3.1, postcss ^8.5.34, eslint ^9.39.5, prettier ^3.10.2, typescript ^5.9.3,
  @next/mdx ^16.5.1, @mdx-js/* ^3.1.1, @types/* bumped); `motion` ^11.18.2 → ^12.43.0 (build fix)
- `pnpm-workspace.yaml`: 4 audit overrides —
  `next@>=16.0.0 <=16.4.4: ^16.4.5`, `postcss@<=8.5.22: ^8.5.23`,
  `postcss-selector-parser@<6.1.5: ^6.1.5`, `sharp@<0.35.5: ^0.35.5`
- `pnpm-lock.yaml`: re-resolved (also contains pre-existing uncommitted changes from before this session)
- `components/ui/scroll-progress.tsx`: removed `layoutEffect` option from `useScroll`
  (removed in motion 12; behavior is now default)

## Key versions
- next 16.2.6 → **16.5.1** (via override; patched ≥16.3.8/16.4.5 line)
- sharp → ≥0.35.5 (libvips 1.3.5), postcss ≥8.5.23, postcss-selector-parser ≥6.1.5
- motion 11.18.2 → **12.43.0** (required: @types/react 19.3.3 `CSSProperties` vs motion 11 `MotionStyle` conflict)
- `eslint-config-next` left pinned at 16.2.6 (no peer warnings, not flagged by audit) — optional follow-up: bump to match next

## Notes / follow-ups (optional)
- `pnpm lint` (whole repo) reports ~41k problems — all from `.backup/mgbwrite/.next/` build
  artifacts (pre-existing). Consider adding `.backup` to eslint ignores or deleting the backup.
- `eslint@9.39.5` is flagged deprecated by pnpm (informational).
- Shell has `CI=1`; plain `pnpm install` runs frozen — use `--no-frozen-lockfile` after config changes.
- npm registry was very slow during this session (10–30s per request).

## If reverting
`git checkout -- package.json pnpm-lock.yaml pnpm-workspace.yaml components/ui/scroll-progress.tsx`
(keeps pre-existing changes? NO — this also reverts pre-existing uncommitted edits; use `git diff` first)