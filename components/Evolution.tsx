import { Bot, Landmark, ShieldCheck, Ship, type LucideIcon } from "lucide-react";
import { EVOLUTION, type DivisionKey } from "@/lib/content";
import { Section } from "./Section";

const ICONS: Record<DivisionKey, LucideIcon> = {
  trade: Ship,
  safe: ShieldCheck,
  bank: Landmark,
  solution: Bot,
};

export function Evolution() {
  return (
    <Section
      id="evolucion"
      index="02"
      eyebrow="Hoy vs. ecosistema completo"
      title="La evolución del modelo: mismo cliente, cuatro capas de valor"
      intro="La operación actual de compras en China se expande hacia las cuatro divisiones sin cambiar de cliente. Cada embarque de nuestros 13 usuarios es el laboratorio vivo del ecosistema."
    >
      <ol className="relative grid gap-5 lg:grid-cols-4">
        {EVOLUTION.map((stage, i) => {
          const Icon = ICONS[stage.key];
          const isLive = i === 0;
          return (
            <li key={stage.key} className={`card relative p-6 ${isLive ? "ring-1 ring-emerald" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-amber">{stage.step}</span>
                <Icon className="h-5 w-5 text-emerald" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{stage.title}</h3>
              <span
                className={`mt-2 inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                  isLive
                    ? "bg-emerald/15 text-emerald"
                    : "bg-amber/15 text-amber"
                }`}
              >
                {stage.status}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{stage.body}</p>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 font-mono text-xs text-slate-500">
        Servicios financieros y de seguros: siempre mediante instituciones financieras, aseguradoras y participantes regulados autorizados.
      </p>
    </Section>
  );
}
