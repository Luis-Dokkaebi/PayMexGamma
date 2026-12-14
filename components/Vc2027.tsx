import { Cpu, Gauge, ShieldCheck, type LucideIcon } from "lucide-react";
import { VC_2027 } from "@/lib/content";
import { Section } from "./Section";

const ICONS: Record<(typeof VC_2027)[number]["key"], LucideIcon> = {
  efficiency: Gauge,
  moat: ShieldCheck,
  ai: Cpu,
};

export function Vc2027() {
  return (
    <Section
      id="vc-2027"
      index="04"
      eyebrow="Lo nuevo que exigen los VCs en 2027"
      title="Diseñado desde el día uno bajo las reglas de eficiencia de 2027"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {VC_2027.map((item) => {
          const Icon = ICONS[item.key];
          return (
            <article key={item.key} className="card flex flex-col p-6">
              <Icon className="h-6 w-6 text-emerald" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="font-mono text-xs text-amber">{item.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.body}</p>
              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 font-mono text-xs dark:border-slate-800">
                {item.targets.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-emerald">▸</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
