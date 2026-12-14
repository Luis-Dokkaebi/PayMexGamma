"use client";

import { useMemo, useState } from "react";
import {
  MAX_ARPU_USD,
  MIN_ARPU_USD,
  SLIDER_STEPS,
  TARGET_ARR_USD,
  computeArrScenario,
  formatInt,
  formatUsd,
  formatUsdCompact,
  sliderToClients,
} from "@/lib/simulator";

const ARPU_STEP = 100;
const MILESTONES = [
  { label: "Hoy", arr: 41_600 },
  { label: "Serie A", arr: 2_500_000 },
  { label: "Meta", arr: TARGET_ARR_USD },
] as const;

export function ArrSimulator() {
  const [position, setPosition] = useState(0);
  const [arpu, setArpu] = useState(MIN_ARPU_USD);
  const scenario = useMemo(() => computeArrScenario(sliderToClients(position), arpu), [position, arpu]);
  const widthPct = Math.max(scenario.progressToTarget * 100, 0.5);

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-semibold">Simulador interactivo · Ecuación de $100M ARR</h3>
        <span className="font-mono text-xs text-slate-500">ARR = clientes activos × ingreso neto anual</span>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <label className="block">
          <span className="flex justify-between font-mono text-sm">
            <span>Clientes activos</span>
            <span className="text-emerald">{formatInt(scenario.clients)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={SLIDER_STEPS}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="mt-3 w-full accent-emerald"
            aria-valuetext={`${scenario.clients} clientes`}
          />
          <span className="flex justify-between font-mono text-[11px] text-slate-500">
            <span>13</span>
            <span>escala logarítmica</span>
            <span>12,500</span>
          </span>
        </label>

        <label className="block">
          <span className="flex justify-between font-mono text-sm">
            <span>ARPU anual (USD)</span>
            <span className="text-amber">{formatUsd(scenario.arpuUsd)}</span>
          </span>
          <input
            type="range"
            min={MIN_ARPU_USD}
            max={MAX_ARPU_USD}
            step={ARPU_STEP}
            value={arpu}
            onChange={(e) => setArpu(Number(e.target.value))}
            className="mt-3 w-full accent-amber"
            aria-valuetext={`${scenario.arpuUsd} dólares`}
          />
          <span className="flex justify-between font-mono text-[11px] text-slate-500">
            <span>$3,200 (Trade hoy)</span>
            <span>$8,000 (Trade+Safe+Bank+Solution)</span>
          </span>
        </label>
      </div>

      <div className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-slate-500">ARR resultante</p>
        <p className="mt-1 font-mono text-4xl font-bold text-emerald sm:text-5xl" aria-live="polite">
          {formatUsd(scenario.arrUsd)}
        </p>
        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald to-amber transition-all" style={{ width: `${widthPct}%` }} />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-500">
          {MILESTONES.map((m) => (
            <span key={m.label}>
              {m.label} · {formatUsdCompact(m.arr)}
            </span>
          ))}
        </div>
      </div>

      <dl className="mt-8 grid gap-4 font-mono text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <dt className="text-xs text-slate-500">Múltiplo vs. hoy ($41.6K)</dt>
          <dd className="mt-1 text-lg font-semibold">{scenario.multipleOfToday.toFixed(1)}x</dd>
        </div>
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <dt className="text-xs text-slate-500">Clientes para Serie A ($2.5M)</dt>
          <dd className="mt-1 text-lg font-semibold">{formatInt(scenario.clientsForSeriesA)}</dd>
        </div>
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <dt className="text-xs text-slate-500">Clientes para $100M a este ARPU</dt>
          <dd className="mt-1 text-lg font-semibold">{formatInt(scenario.clientsForTarget)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-slate-500">
        Simulación ilustrativa: no es una proyección garantizada. El punto de partida (13 × $3,200) es el run-rate inicial reportado.
      </p>
    </div>
  );
}
