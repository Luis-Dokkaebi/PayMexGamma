"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { STAGE_INTERESTS } from "@/lib/validation";

const STAGE_LABELS: Record<(typeof STAGE_INTERESTS)[number], string> = {
  angel: "Inversionista ángel",
  "pre-seed": "Fondo Pre-Seed",
  seed: "Fondo Seed",
  "series-a": "Fondo Serie A",
  other: "Otro",
};

type Status = { readonly kind: "idle" | "sending" | "ok" | "error"; readonly text?: string };

export function LeadForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!body.success) throw new Error(body.error ?? "No pudimos enviar tu solicitud.");
      form.reset();
      setStatus({ kind: "ok", text: "Solicitud recibida. Te contactaremos con acceso al Data Room." });
    } catch (err) {
      setStatus({ kind: "error", text: err instanceof Error ? err.message : "No pudimos enviar tu solicitud." });
    }
  };

  return (
    <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      <label className="block text-sm">
        Nombre *
        <input name="name" required minLength={2} maxLength={120} className="input mt-1" autoComplete="name" />
      </label>
      <label className="block text-sm">
        Firma / Fondo
        <input name="firm" maxLength={160} className="input mt-1" autoComplete="organization" />
      </label>
      <label className="block text-sm">
        Email *
        <input name="email" type="email" required maxLength={254} className="input mt-1" autoComplete="email" />
      </label>
      <label className="block text-sm">
        Etapa de interés *
        <select name="stage_interest" required defaultValue="pre-seed" className="input mt-1">
          {STAGE_INTERESTS.map((s) => (
            <option key={s} value={s}>
              {STAGE_LABELS[s]}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm sm:col-span-2">
        Comentarios (reunión, cohortes, Data Room)
        <textarea name="notes" maxLength={2_000} rows={4} className="input mt-1" />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className="btn-primary">
          <Send className="h-4 w-4" /> {status.kind === "sending" ? "Enviando…" : "Solicitar acceso"}
        </button>
        {status.text ? (
          <p role="status" className={`text-sm ${status.kind === "ok" ? "text-emerald" : "text-amber"}`}>
            {status.text}
          </p>
        ) : null}
      </div>
    </form>
  );
}
