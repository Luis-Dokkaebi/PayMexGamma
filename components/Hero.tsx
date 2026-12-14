import { ArrowRight, Lock, Smartphone } from "lucide-react";
import { APP_URL, HERO } from "@/lib/content";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
        <p className="eyebrow">
          <span className="text-amber">01</span> · {HERO.eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          {HERO.headline}
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-600 dark:text-slate-400">{HERO.subheadline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#memorandum" className="btn-primary">
            Leer Memorándum VC 2027 (Pre-Seed) <ArrowRight className="h-4 w-4" />
          </a>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <Smartphone className="h-4 w-4" /> Probar App Móvil Pay Mex
          </a>
          <a href="#data-room" className="btn-secondary">
            <Lock className="h-4 w-4" /> Solicitar Acceso a Cohortes y Data Room
          </a>
        </div>

        <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO.kpis.map((kpi) => (
            <div key={kpi.label} className="card p-5">
              <dt className="font-mono text-xs uppercase tracking-widest text-slate-500">{kpi.label}</dt>
              <dd className="mt-2 font-mono text-2xl font-bold text-emerald">{kpi.value}</dd>
              <dd className="mt-2 text-sm text-slate-600 dark:text-slate-400">{kpi.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 font-mono text-xs text-slate-500">
          Honestidad radical: sin ingresos inflados ni clientes inexistentes. Las cifras proyectadas se marcan como metas.
        </p>
      </div>
    </section>
  );
}
