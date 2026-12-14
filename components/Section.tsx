import type { ReactNode } from "react";

interface SectionProps {
  readonly id: string;
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro?: string;
  readonly children: ReactNode;
}

export function Section({ id, index, eyebrow, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-slate-200 py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">
          <span className="text-amber">{index}</span> · {eyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {intro ? <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-400">{intro}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
