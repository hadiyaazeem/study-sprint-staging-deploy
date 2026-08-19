# Part C — Reflection

## Branching Strategy Used
GitHub Flow: short-lived feature branches off `main`, named
`feature/<short-description>` (e.g. `feature/random-quote-endpoint`),
merged back into `main` via a reviewed pull request. `main` is always
deployable — every merge to it triggers a staging deploy.

## Reflection (≈320 words)

Branching and review discipline is what makes it safe to let a machine
auto-deploy on every merge. Without a required PR and passing CI check,
`main` would only be as reliable as whatever the last person happened to
type before hitting push — and the staging pipeline would faithfully ship
that mistake within seconds. The review step is a human quality gate that
sits *before* the automated one, catching the class of problems a linter
or test suite structurally cannot: whether the change is the *right*
change, not just a *working* one.

Concretely: CI can confirm `npm test` passes and the build succeeds, but
it has no opinion on whether an endpoint leaks more data than it should,
whether an edge case was left untested on purpose, or whether the code
quietly duplicates logic that already exists elsewhere in the codebase.
Those are judgment calls, and judgment calls need a second pair of eyes.

A concrete example: suppose the `/api/quote` feature had been written to
also log the caller's IP address "for analytics" inside the route handler,
with no test covering it and no mention in the PR description. `npm test`
and `npm run lint` would both pass cleanly — nothing about that line is
syntactically wrong or untested-by-omission in a way Jest would flag. A
reviewer reading the diff, however, would immediately ask *why* an
unauthenticated quote endpoint is persisting user IPs, whether that needs
a privacy review, and whether it belongs in this PR at all. That comment
either gets the line removed or gets it properly scoped and documented —
either way, it never reaches the staging pipeline in its original form.
Without review, it would auto-deploy to staging the moment CI went green,
because CI was never designed to ask "should this exist," only "does this
run."

That's the real link between Part A and Part B: CI/CD enforces that code
*works*; code review enforces that code *belongs*. Auto-deployment is only
as trustworthy as the gate placed in front of it, and the PR review is
that gate.
