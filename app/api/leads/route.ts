import { fail, isSameOriginJson, ok, readJson } from "@/lib/http";
import { clientKey, createRateLimiter } from "@/lib/rateLimit";
import { getSupabaseAdmin } from "@/lib/supabaseServer";
import { validateLead } from "@/lib/validation";

export const runtime = "nodejs";

const limiter = createRateLimiter(5, 10 * 60 * 1_000);

export async function POST(request: Request): Promise<Response> {
  if (!isSameOriginJson(request.headers)) return fail("Solicitud no permitida.", 403);
  if (!limiter.check(clientKey(request.headers))) {
    return fail("Demasiadas solicitudes. Intenta más tarde.", 429);
  }

  const parsed = validateLead(await readJson(request));
  if (!parsed.ok) return fail(parsed.errors.join(" "), 400);

  const supabase = getSupabaseAdmin();
  if (!supabase) return fail("Registro temporalmente no disponible.", 503);

  const { error } = await supabase.from("investor_leads").insert(parsed.data);
  if (error) {
    console.error("[leads] insert failed", { code: error.code, message: error.message });
    return fail("No pudimos guardar tu solicitud. Intenta de nuevo.", 500);
  }
  return ok({ received: true }, 201);
}
