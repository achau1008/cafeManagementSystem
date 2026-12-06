# Cafe Management System

A web application foundation for a cafe management system, built with the Next.js App Router, React, TypeScript, and Tailwind CSS.

> This repository currently contains the project setup only. Product requirements, persistence, authentication, and integrations have not been selected or implemented.

## Requirements

- Node.js 22 (see `.nvmrc`)
- npm 10 or later

## Getting started

```bash
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Common commands

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the local development server       |
| `npm run lint`         | Run ESLint                               |
| `npm run typecheck`    | Check TypeScript types                   |
| `npm run format`       | Format supported files with Prettier     |
| `npm run format:check` | Verify formatting without changing files |
| `npm run build`        | Create a production build                |
| `npm start`            | Serve the production build               |

Run the quality checks before opening a pull request:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
src/
  app/                 App Router routes, layouts, and global styles
  components/          Shared UI components (add when needed)
  lib/                 Shared utilities and integrations (add when needed)
docs/
  decisions/           Architecture Decision Records
  ARCHITECTURE.md      Application boundaries and conventions
  DEVELOPMENT.md       Local workflow and code standards
  DEPLOYMENT.md        Build and deployment guidance
```

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the development workflow and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for architectural conventions.

## Environment variables

Copy `.env.example` to `.env.local` for local configuration. Never commit `.env.local`, credentials, or production secrets. Document new variables in `.env.example` and in the relevant deployment configuration.

## Project documents

- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Architecture Decision Record template](docs/decisions/000-template.md)
