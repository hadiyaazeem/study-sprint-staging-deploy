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

function getRandomQuote() {
  const index = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[index];
}

module.exports = { getRandomQuote, QUOTES };
