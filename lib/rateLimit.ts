/**
 * Rate limiter de ventana deslizante en memoria.
 * En serverless cada instancia tiene su propio mapa: es una defensa básica,
 * no un límite global. Para límites estrictos usa un store compartido.
 */

export interface RateLimiter {
  check(key: string, now?: number): boolean;
}

export function createRateLimiter(limit: number, windowMs: number): RateLimiter {
  const hits = new Map<string, readonly number[]>();

  return {
    check(key: string, now: number = Date.now()): boolean {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      hits.set(key, [...recent, now]);
      return true;
    },
  };
}

/** Primera IP de x-forwarded-for (Vercel la establece). */
export function clientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || headers.get("x-real-ip") || "unknown";
}
