const request = require("supertest");
const express = require("express");
const { getRandomQuote } = require("../quotes");

// Build a minimal app instance mirroring server.js's relevant route,
// so the test doesn't depend on the server actually listening on a port.
function buildApp() {
  const app = express();
  app.get("/api/quote", (req, res) => {
    res.json({ quote: getRandomQuote() });
  });
  app.get("/health", (req, res) => {
    res.json({ status: "ok", environment: "test" });
  });
  return app;
}

describe("GET /api/quote", () => {
  const app = buildApp();

  test("responds with 200 and a quote field", async () => {
    const res = await request(app).get("/api/quote");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("quote");
    expect(typeof res.body.quote).toBe("string");
  });
});

describe("GET /health", () => {
  const app = buildApp();

  test("responds with status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
