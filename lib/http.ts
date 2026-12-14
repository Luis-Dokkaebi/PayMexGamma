import { timingSafeEqual } from "node:crypto";

/** Sobre de respuesta consistente para todas las API routes. */
export interface ApiEnvelope<T> {
  readonly success: boolean;
  readonly data: T | null;
  readonly error: string | null;
}

export function ok<T>(data: T, status = 200): Response {
  const body: ApiEnvelope<T> = { success: true, data, error: null };
  return Response.json(body, { status });
}

export function fail(error: string, status: number): Response {
  const body: ApiEnvelope<null> = { success: false, data: null, error };
  return Response.json(body, { status });
}

/**
 * Protección CSRF básica: exige JSON y que Origin (si existe) coincida con Host.
 * Los navegadores siempre envían Origin en POST cross-site.
 */
export function isSameOriginJson(headers: Headers): boolean {
  const contentType = headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) return false;
  const origin = headers.get("origin");
  if (!origin) return true;
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Comparación de tokens en tiempo constante. */
export function safeTokenEquals(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/** Lee JSON sin lanzar; devuelve undefined si el cuerpo es inválido. */
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}
