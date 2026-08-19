## What
Adds a new `GET /api/quote` endpoint that returns a random study
motivation quote as JSON, plus unit + integration tests and a lint
config so CI can gate on code quality.

## Why
Small, self-contained feature to exercise the full branch → review →
CI → staging pipeline required for this assignment.

## Changes
- `quotes.js` — quote pool + `getRandomQuote()`
- `server.js` — new `GET /api/quote` route
- `tests/quotes.test.js` — unit tests for the quote picker
- `tests/quote.route.test.js` — integration test for the route via supertest
- `eslint.config.js` — lint rules used by CI
- `.github/workflows/ci.yml` — lint + test + build on every PR

## Self-review notes (things I'd flag as a reviewer)
1. `getRandomQuote()` has no way to inject a fixed quote for testing —
   the "returns a valid quote" test works, but a deterministic test
   (mocking `Math.random`) would be stronger and less flaky at scale.
2. The quote pool is hardcoded in `quotes.js`. If this ever needs to be
   editable without a redeploy, it should move to a config file or a
   small data store instead of living in code.

## How to test
```
npm install
npm test
npm run lint
npm run build
npm run start:staging
curl http://localhost:4000/api/quote
```
