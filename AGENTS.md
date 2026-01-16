# Repository Guidelines

## Project Structure & Module Organization
- `app/` holds the Next.js App Router entry points (`app/page.tsx`, `app/layout.tsx`) and global styles (`app/globals.css`).
- `components/` contains UI building blocks, layout pieces, and section components (e.g., `components/sections/`, `components/ui/`).
- `lib/` provides shared utilities and animation helpers.
- `hooks/` contains custom React hooks.
- `public/` stores static assets and images served at the site root.

## Build, Test, and Development Commands
- `npm run dev`: Start the local dev server at `http://localhost:3000`.
- `npm run build`: Create a production build.
- `npm run start`: Run the production server from the build output.
- `npm run lint`: Run ESLint with Next.js rules.

## Coding Style & Naming Conventions
- TypeScript is enabled with `strict` mode (`tsconfig.json`); prefer typed props and explicit exports.
- Use 2-space indentation to match existing JSON and config files.
- Component files use `PascalCase` (e.g., `components/sections/Hero.tsx`); hooks use `useX` in `camelCase` (e.g., `hooks/useMediaQuery.ts`).
- Styling uses Tailwind CSS with custom tokens in `app/globals.css`; keep utility classes readable and grouped.

## Testing Guidelines
- No dedicated test framework is configured yet. If you add tests, document the runner and add scripts to `package.json`.
- When introducing tests, prefer colocating them near the feature (e.g., `components/sections/__tests__/Hero.test.tsx`).

## Commit & Pull Request Guidelines
- Git history shows only the initial commit, so no established convention exists yet. Use concise, imperative messages (e.g., `Add hero animation timing`).
- PRs should include a clear description, key files touched, and UI screenshots or screen recordings for visual changes.
- Note any manual verification steps (e.g., `npm run dev`, scroll-trigger checks).

## Configuration & Environment
- Next.js configuration lives in `next.config.ts`; ESLint rules are in `eslint.config.mjs`.
- If you introduce environment variables, document them in `README.md` and provide a `.env.example`.
