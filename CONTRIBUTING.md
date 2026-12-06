# Contributing

Thanks for helping improve the Cafe Management System.

## Before you start

1. Read [the development guide](docs/DEVELOPMENT.md) and [the architecture guide](docs/ARCHITECTURE.md).
2. For a substantial change, open an issue or discuss the approach with the maintainers before implementation.
3. Keep changes focused. Do not introduce a database, authentication provider, or external service without an agreed requirement.

## Pull requests

- Use a clear, imperative summary for the change.
- Explain the user or engineering problem, the solution, and any trade-offs.
- Include screenshots for visual changes and document configuration changes.
- Keep secrets, local environment files, generated output, and unrelated formatting changes out of the PR.
- Ensure CI passes before requesting review.

## Local checks

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run build
```

Add focused tests when introducing behavior. The test runner and test conventions should be selected with the first feature that needs them, rather than adding an unused framework to this foundation.
