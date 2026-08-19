/**
 * quotes.js
 * Small, self-contained feature: a pool of study motivation quotes
 * and a function to pick one at random. Kept separate from server.js
 * so it can be unit-tested in isolation.
 */

const QUOTES = [
  "Small steps every day beat one big push once a week.",
  "Discipline is choosing between what you want now and what you want most.",
  "You don't have to be great to start, but you have to start to be great.",
  "Progress, not perfection.",
  "Focus on being productive instead of busy.",
];

// pool and rng are injectable so tests can assert a specific outcome
// instead of only "it's some string in the pool" (addresses self-review
// note #1 in PR_DESCRIPTION.md — deterministic tests, less flaky at scale).
function getRandomQuote(pool = QUOTES, rng = Math.random) {
  const index = Math.floor(rng() * pool.length);
  return pool[index];
}

module.exports = { getRandomQuote, QUOTES };