/**
 * Ecuación de $100M ARR: clientes activos × ingreso neto anual promedio (ARPU).
 * Funciones puras usadas por el simulador interactivo.
 */

export const MIN_CLIENTS = 13;
export const MAX_CLIENTS = 12_500;
export const MIN_ARPU_USD = 3_200;
export const MAX_ARPU_USD = 8_000;
export const TARGET_ARR_USD = 100_000_000;
export const SERIES_A_ARR_USD = 2_500_000;
export const SLIDER_STEPS = 1_000;

export interface ArrScenario {
  readonly clients: number;
  readonly arpuUsd: number;
  readonly arrUsd: number;
  readonly progressToTarget: number;
  readonly clientsForSeriesA: number;
  readonly clientsForTarget: number;
  readonly multipleOfToday: number;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/** Posición lineal del slider (0..SLIDER_STEPS) a número de clientes en escala logarítmica. */
export function sliderToClients(position: number): number {
  const ratio = clamp(position, 0, SLIDER_STEPS) / SLIDER_STEPS;
  return Math.round(MIN_CLIENTS * Math.pow(MAX_CLIENTS / MIN_CLIENTS, ratio));
}

/** Inversa de sliderToClients. */
export function clientsToSlider(clients: number): number {
  const safe = clamp(clients, MIN_CLIENTS, MAX_CLIENTS);
  const ratio = Math.log(safe / MIN_CLIENTS) / Math.log(MAX_CLIENTS / MIN_CLIENTS);
  return Math.round(ratio * SLIDER_STEPS);
}

export function computeArrScenario(clients: number, arpuUsd: number): ArrScenario {
  const safeClients = Math.round(clamp(clients, MIN_CLIENTS, MAX_CLIENTS));
  const safeArpu = clamp(arpuUsd, MIN_ARPU_USD, MAX_ARPU_USD);
  const arrUsd = safeClients * safeArpu;
  const todayArr = MIN_CLIENTS * MIN_ARPU_USD;
  return {
    clients: safeClients,
    arpuUsd: safeArpu,
    arrUsd,
    progressToTarget: Math.min(arrUsd / TARGET_ARR_USD, 1),
    clientsForSeriesA: Math.ceil(SERIES_A_ARR_USD / safeArpu),
    clientsForTarget: Math.ceil(TARGET_ARR_USD / safeArpu),
    multipleOfToday: arrUsd / todayArr,
  };
}

const usdCompact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

const usdFull = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const integer = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export const formatUsdCompact = (value: number): string => usdCompact.format(value);
export const formatUsd = (value: number): string => usdFull.format(value);
export const formatInt = (value: number): string => integer.format(value);
