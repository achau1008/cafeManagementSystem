# Development guide

## Prerequisites

- Node.js 22 and npm 10 or later
- Git

Use the repository's Node version with `nvm use` when nvm is installed.

## First run

```bash
npm ci
cp .env.example .env.local
npm run dev
```

The development server is available at [http://localhost:3000](http://localhost:3000). `.env.local` is ignored by Git; do not put real credentials in `.env.example`.

## Quality checks

Run these checks before submitting changes:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

Use `npm run format` to apply formatting. The same checks run in GitHub Actions for pushes and pull requests.

## Code conventions

- Follow the existing TypeScript, React, and Tailwind patterns.
- Keep components and changes focused; prefer Server Components unless client behavior is required.
- Make accessibility part of UI work: semantic HTML, keyboard access, visible focus, and appropriate labels.
- Keep configuration and credentials out of source control. Add configuration keys to `.env.example` with safe, non-secret defaults.
- Update the relevant docs when changing setup, environment variables, architecture, or operational behavior.

## Tests

There is not yet a test framework because this setup has no application behavior to test. Add a focused unit/component or end-to-end testing approach when the first feature defines the needs, then make the test suite part of CI.

## Dependency changes

Use npm to add or remove packages and commit `package-lock.json` with dependency changes. Prefer actively maintained packages and avoid adding overlapping libraries without a clear need.
