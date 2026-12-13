# Deployment

## Build and run

Use Node.js 22 and npm. From a clean checkout:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm start
```

The production server listens on port `3000` by default; set `PORT` in the hosting environment if needed. Configure the platform to run `npm ci` and `npm run build` during its build phase, then `npm start` to serve the generated application.

## Environment configuration

Set environment variables through the hosting platform's configuration or secret manager, not in source control. `NEXT_PUBLIC_*` values are embedded for browser access and must never contain secrets. Keep `.env.example` current with safe example values.

The only current example variable is `NEXT_PUBLIC_APP_URL`. Database, auth, and other service configuration is intentionally absent until those integrations are selected.

## Release checklist

- Review CI and the production build result.
- Confirm production environment variables and secrets are configured.
- Verify the deployed application and its important routes after release.
- Define rollback, monitoring, data backup, and migration procedures before adding persistent production data.

No hosting platform, migration process, monitoring service, or production readiness claim is implied by this setup.
