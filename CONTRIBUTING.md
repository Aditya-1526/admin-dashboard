# Contributing

## Setup

```bash
git clone https://github.com/<your-username>/help-study-abroad.git
cd help-study-abroad
npm install
cp .env.local.example .env.local
# Fill in NEXTAUTH_SECRET in .env.local
npm run dev
```

## Coding conventions

- TypeScript strict mode — no `any` types
- MUI components only for UI (no custom CSS files)
- Zustand stores for all shared state
- `React.memo` on all list-item/card components
- `useCallback` for event handlers, `useMemo` for derived values

## Commit style

```
feat: add user export to CSV
fix: reset search when category changes
chore: update dependencies
```
