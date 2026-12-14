"use client";

import { useState } from "react";
import { FOUR_FITS } from "@/lib/content";
import { CohortPanel } from "./CohortPanel";

export function FourFits() {
  const [active, setActive] = useState(0);
  const fit = FOUR_FITS[active];

  return (
    <div className="card overflow-hidden">
      <div role="tablist" aria-label="Four Fits" className="grid grid-cols-2 border-b border-slate-200 sm:grid-cols-4 dark:border-slate-800">
        {FOUR_FITS.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              id={`fit-tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`fit-panel-${item.id}`}
              onClick={() => setActive(i)}
              className={`px-4 py-4 text-left font-mono text-xs transition sm:text-sm ${
                selected
                  ? "bg-emerald/10 text-emerald shadow-[inset_0_-2px_0_#10B981]"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <span className="text-amber">{item.id}.</span> {item.tab}
            </button>
          );
        })}
      </div>
      <div id={`fit-panel-${fit.id}`} role="tabpanel" aria-labelledby={`fit-tab-${fit.id}`} className="p-6 sm:p-8">
        <h3 className="text-xl font-semibold">{fit.title}</h3>
        <dl className="mt-6 grid gap-6 md:grid-cols-2">
          {fit.blocks.map((block) => (
            <div key={block.label}>
              <dt className="font-mono text-xs uppercase tracking-widest text-amber">{block.label}</dt>
              <dd className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">{block.text}</dd>
            </div>
          ))}
        </dl>
        {fit.id === "A" ? <CohortPanel /> : null}
      </div>
    </div>
  );
}
