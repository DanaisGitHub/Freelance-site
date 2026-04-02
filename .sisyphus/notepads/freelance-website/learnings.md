<!-- OMO_INTERNAL_INITIATOR -->
## Task 8 — Railway deployment config
- Added a production Dockerfile for Next.js standalone output using node:20-alpine.
- Added Railway config to build from the Dockerfile and start with `node server.js`.
- Required Railway env vars to set in the dashboard: `RESEND_API_KEY`, `NEXT_PUBLIC_CALENDLY_URL`.
