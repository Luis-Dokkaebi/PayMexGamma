import { describe, expect, test } from "vitest";
import { fail, isSameOriginJson, ok, readJson, safeTokenEquals } from "@/lib/http";
import { clientKey, createRateLimiter } from "@/lib/rateLimit";

const headers = (init: Record<string, string>) => new Headers(init);

describe("isSameOriginJson", () => {
  test("acepta JSON sin Origin o mismo origen", () => {
    expect(isSameOriginJson(headers({ "content-type": "application/json" }))).toBe(true);
    expect(
      isSameOriginJson(headers({ "content-type": "application/json", origin: "https://a.app", host: "a.app" })),
    ).toBe(true);
  });

  test("rechaza otro origen, origen malformado y no-JSON", () => {
    expect(
      isSameOriginJson(headers({ "content-type": "application/json", origin: "https://evil.io", host: "a.app" })),
    ).toBe(false);
    expect(isSameOriginJson(headers({ "content-type": "application/json", origin: "::", host: "a.app" }))).toBe(false);
    expect(isSameOriginJson(headers({ "content-type": "text/plain" }))).toBe(false);
  });
});

describe("safeTokenEquals", () => {
  test("compara tokens", () => {
    expect(safeTokenEquals("abc", "abc")).toBe(true);
    expect(safeTokenEquals("abc", "abd")).toBe(false);
    expect(safeTokenEquals("abc", "abcd")).toBe(false);
    expect(safeTokenEquals(null, "abc")).toBe(false);
    expect(safeTokenEquals("abc", undefined)).toBe(false);
  });
});

describe("envelopes", () => {
  test("ok y fail construyen el sobre", async () => {
    const good = ok({ id: 1 }, 201);
    expect(good.status).toBe(201);
    expect(await good.json()).toEqual({ success: true, data: { id: 1 }, error: null });
    const bad = fail("x", 400);
    expect(await bad.json()).toEqual({ success: false, data: null, error: "x" });
  });

  test("readJson devuelve undefined con cuerpo inválido", async () => {
    expect(await readJson(new Request("http://x", { method: "POST", body: "{" }))).toBeUndefined();
    expect(await readJson(new Request("http://x", { method: "POST", body: '{"a":1}' }))).toEqual({ a: 1 });
  });
});

describe("rate limiter", () => {
  test("bloquea tras el límite y libera tras la ventana", () => {
    const limiter = createRateLimiter(2, 1_000);
    expect(limiter.check("ip", 0)).toBe(true);
    expect(limiter.check("ip", 10)).toBe(true);
    expect(limiter.check("ip", 20)).toBe(false);
    expect(limiter.check("ip", 1_500)).toBe(true);
  });

  test("clientKey usa x-forwarded-for, x-real-ip o unknown", () => {
    expect(clientKey(headers({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" }))).toBe("1.1.1.1");
    expect(clientKey(headers({ "x-real-ip": "3.3.3.3" }))).toBe("3.3.3.3");
    expect(clientKey(headers({}))).toBe("unknown");
  });
});
