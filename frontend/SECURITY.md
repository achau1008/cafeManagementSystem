# Security policy

## Reporting a vulnerability

Please do not report security vulnerabilities in public issues or pull requests. Use the repository host's private vulnerability-reporting feature, or contact a project maintainer through a trusted private channel.

Include the affected component, impact, and steps to reproduce where safe. Avoid sharing real customer data, credentials, or other sensitive information.

## Security expectations

- Never commit secrets; use environment variables and the deployment platform's secret manager.
- Validate and authorize requests at the server boundary.
- Treat client-provided values as untrusted.
- Keep dependencies current and review automated dependency alerts.

Authentication, authorization, data storage, and operational security controls are not yet implemented; define and review them before handling real user or business data.
