import { fail, ok } from "@/lib/http";
import { clientKey, createRateLimiter } from "@/lib/rateLimit";
import { getSupabaseAdmin } from "@/lib/supabaseServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const limiter = createRateLimiter(60, 60 * 1_000);

export async function GET(request: Request): Promise<Response> {
  if (!limiter.check(clientKey(request.headers))) return fail("Demasiadas solicitudes.", 429);
  const supabase = getSupabaseAdmin();
  if (!supabase) return ok({ configured: false, rows: [] });

  const { data, error } = await supabase
    .from("cohort_metrics")
    .select(
      "period_month, active_users, china_orders, monthly_retention_pct, repurchase_rate_pct, sean_ellis_very_disappointed_pct, sean_ellis_respondents",
    )
    .order("period_month", { ascending: false })
    .limit(12);

  if (error) {
    console.error("[cohort] select failed", { code: error.code, message: error.message });
    return fail("No pudimos cargar las métricas de cohorte.", 500);
  }
  return ok({ configured: true, rows: data ?? [] });
}
