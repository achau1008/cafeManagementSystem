# Architecture

## Current foundation

The application uses the Next.js App Router, React, TypeScript, and Tailwind CSS. Routes, layouts, metadata, and global styles live under `src/app`. This repository is a technical foundation, not a completed cafe product.

## Boundaries and conventions

- **Routes:** Keep route-specific UI and loading/error boundaries close to their route in `src/app`.
- **Rendering:** Prefer Server Components. Add `"use client"` only for UI that needs browser state, event handlers, or client-only APIs; keep that boundary as small as practical.
- **Shared UI:** Put genuinely reusable components in `src/components`. Keep one-off route components alongside their route.
- **Shared logic:** Put small, framework-independent helpers in `src/lib`. Group integrations by domain when they are introduced.
- **Data access:** Access persistence and third-party services from server-only code. Do not expose secrets or privileged operations to Client Components.
- **Validation and authorization:** Validate untrusted input at entry points and enforce authorization on the server for every protected operation.
- **Types:** Keep TypeScript strict. Model domain types explicitly when the domain is defined; avoid speculative schemas and broad catch-all types.

## Not decided yet

No product or infrastructure decisions should be inferred from this scaffold. In particular, the project has no chosen database, ORM, authentication provider, payment provider, hosting platform, or domain model. Select these in response to requirements and record decisions in [the ADR directory](decisions/).

## Architecture Decision Records

For decisions with meaningful long-term consequences, create a numbered record from [the template](decisions/000-template.md). Capture context, the decision, alternatives, and consequences. Small local implementation choices do not need an ADR.
