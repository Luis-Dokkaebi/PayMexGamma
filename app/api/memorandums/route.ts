import { fail, isSameOriginJson, ok, readJson, safeTokenEquals } from "@/lib/http";
import { clientKey, createRateLimiter } from "@/lib/rateLimit";
import { getSupabaseAdmin } from "@/lib/supabaseServer";
import { validateMemorandum } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SLUG = "pay-mex-pre-seed";
const MAX_VERSIONS = 20;
const readLimiter = createRateLimiter(60, 60 * 1_000);
const writeLimiter = createRateLimiter(10, 10 * 60 * 1_000);

/** Lista las últimas versiones guardadas (la más reciente primero). */
export async function GET(request: Request): Promise<Response> {
  if (!readLimiter.check(clientKey(request.headers))) return fail("Demasiadas solicitudes.", 429);
  const supabase = getSupabaseAdmin();
  if (!supabase) return ok({ configured: false, versions: [] });

  const { data, error } = await supabase
    .from("investor_memorandums")
    .select("id, version, title, content, author, created_at")
    .eq("slug", SLUG)
    .order("version", { ascending: false })
    .limit(MAX_VERSIONS);

  if (error) {
    console.error("[memorandums] select failed", { code: error.code, message: error.message });
    return fail("No pudimos cargar las versiones.", 500);
  }
  return ok({ configured: true, versions: data ?? [] });
}

/** Guarda una nueva versión. Requiere el header x-admin-token. */
export async function POST(request: Request): Promise<Response> {
  if (!isSameOriginJson(request.headers)) return fail("Solicitud no permitida.", 403);
  if (!writeLimiter.check(clientKey(request.headers))) return fail("Demasiadas solicitudes.", 429);
  if (!safeTokenEquals(request.headers.get("x-admin-token"), process.env.MEMO_ADMIN_TOKEN)) {
    return fail("Token de administrador inválido.", 401);
  }

  const parsed = validateMemorandum(await readJson(request));
  if (!parsed.ok) return fail(parsed.errors.join(" "), 400);

  const supabase = getSupabaseAdmin();
  if (!supabase) return fail("Base de datos no configurada.", 503);

  // version la asigna el trigger next_memorandum_version(); 1 es un marcador.
  const { data, error } = await supabase
    .from("investor_memorandums")
    .insert({ ...parsed.data, slug: SLUG, version: 1 })
    .select("id, version, title, content, author, created_at")
    .single();

  if (error) {
    console.error("[memorandums] insert failed", { code: error.code, message: error.message });
    return fail("No pudimos guardar la versión.", 500);
  }
  return ok(data, 201);
}
