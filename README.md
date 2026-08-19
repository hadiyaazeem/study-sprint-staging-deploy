# Study Sprint — Staging Deployment

Small static site served by Express, deployable to staging or production via the `APP_ENV` environment variable (no code changes required).

## Setup

```bash
npm install
```

## Build + Run — Staging

```bash
npm run build:staging   # or: APP_ENV=staging node build.js
npm run start:staging   # runs on http://localhost:4000
```

## Build + Run — Production

```bash
APP_ENV=production node build.js
npm run start:production   # runs on http://localhost:8080
```

## One-shot staging deploy (simulated CI/CD)

```bash
./deploy_staging.sh
```

Installs deps → builds → starts the staging server → hits `/health` to confirm it's live.

## Verify

```bash
curl http://localhost:4000/health
# {"status":"ok","environment":"staging"}
```

## Files

- `public/index.html` — source page with an `__APP_ENV__` placeholder
- `build.js` — build step that stamps the target environment into `dist/index.html`
- `server.js` — Express server, shared by staging and production
- `package.json` — install + start scripts for both environments
- `deploy_staging.sh` — end-to-end staging deploy script
