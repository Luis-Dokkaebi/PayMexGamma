"use client";

import { useEffect, useState } from "react";

interface CohortRow {
  readonly period_month: string;
  readonly active_users: number;
  readonly china_orders: number | null;
  readonly monthly_retention_pct: number | null;
  readonly repurchase_rate_pct: number | null;
  readonly sean_ellis_very_disappointed_pct: number | null;
}

type State =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly configured: boolean; readonly rows: readonly CohortRow[] }
  | { readonly status: "error" };

const pending = "En medición";
const pct = (v: number | null) => (v === null ? pending : `${v}%`);
const num = (v: number | null) => (v === null ? pending : String(v));

export function CohortPanel() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/cohort", { signal: controller.signal })
      .then((res) => res.json())
      .then((body) => {
        if (!body.success) throw new Error(body.error ?? "error");
        setState({ status: "ready", configured: body.data.configured, rows: body.data.rows });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({ status: "error" });
      });
    return () => controller.abort();
  }, []);

  const rows: readonly CohortRow[] =
    state.status === "ready" && state.rows.length > 0
      ? state.rows
      : [
          {
            period_month: "2026-12-01",
            active_users: 13,
            china_orders: null,
            monthly_retention_pct: null,
            repurchase_rate_pct: null,
            sean_ellis_very_disappointed_pct: null,
          },
        ];

  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left text-sm">
        <caption className="px-4 pt-3 text-left font-mono text-xs text-slate-500">
          Cohorte fundadora · {state.status === "ready" && state.configured ? "datos en vivo (Supabase)" : "línea base verificada"}
        </caption>
        <thead className="font-mono text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-2">Mes</th>
            <th className="px-4 py-2">Activos</th>
            <th className="px-4 py-2">Pedidos China</th>
            <th className="px-4 py-2">Retención</th>
            <th className="px-4 py-2">Recompra</th>
            <th className="px-4 py-2">Sean Ellis</th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {rows.map((row) => (
            <tr key={row.period_month} className="border-t border-slate-200 dark:border-slate-800">
              <td className="px-4 py-2">{row.period_month.slice(0, 7)}</td>
              <td className="px-4 py-2 text-emerald">{row.active_users}</td>
              <td className="px-4 py-2">{num(row.china_orders)}</td>
              <td className="px-4 py-2">{pct(row.monthly_retention_pct)}</td>
              <td className="px-4 py-2">{pct(row.repurchase_rate_pct)}</td>
              <td className="px-4 py-2">{pct(row.sean_ellis_very_disappointed_pct)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {state.status === "error" ? (
        <p className="px-4 pb-3 text-xs text-amber">No pudimos cargar datos en vivo; se muestra la línea base.</p>
      ) : null}
    </div>
  );
}
