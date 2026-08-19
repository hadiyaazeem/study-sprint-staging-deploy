const { getRandomQuote, QUOTES } = require("../quotes");

describe("getRandomQuote", () => {
  test("returns a string", () => {
    expect(typeof getRandomQuote()).toBe("string");
  });

  test("returns a quote that exists in the QUOTES pool", () => {
    const quote = getRandomQuote();
    expect(QUOTES).toContain(quote);
  });

  test("QUOTES pool is not empty", () => {
    expect(QUOTES.length).toBeGreaterThan(0);
  });
});
