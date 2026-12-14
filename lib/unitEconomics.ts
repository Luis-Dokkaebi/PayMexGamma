/**
 * Unit economics de la cohorte fundadora: fuente única para memorándum y sitio.
 * Supuestos explícitos (editar aquí y todo se recalcula):
 * - ARPU = ingreso neto anual por comerciante (margen comercial + comisión logística).
 * - Margen bruto sobre ese ingreso neto, después de costos directos de fulfillment.
 * - LTV y CAC Payback se calculan sobre utilidad bruta, no sobre ingreso.
 */

export const ACTIVE_USERS = 13;
export const ARPU_TODAY_USD = 3_200;
export const ARPU_FULL_STACK_USD = 8_000;
export const GROSS_MARGIN_TODAY = 0.28;
export const CAC_USD = 320;
export const AVG_RETENTION_MONTHS = 24;
export const SAM_USD = 18_000_000_000;
export const TARGET_ARR_USD = 100_000_000;
export const TARGET_CLIENTS = 12_500;

export interface UnitEconomics {
  readonly runRateArrUsd: number;
  readonly grossProfitPerYearUsd: number;
  readonly grossProfitPerMonthUsd: number;
  readonly cacPaybackMonths: number;
  readonly ltvUsd: number;
  readonly ltvToCac: number;
  readonly targetArrUsd: number;
  readonly targetShareOfSam: number;
}

export function computeUnitEconomics(): UnitEconomics {
  const grossProfitPerYearUsd = ARPU_TODAY_USD * GROSS_MARGIN_TODAY;
  const grossProfitPerMonthUsd = grossProfitPerYearUsd / 12;
  const ltvUsd = grossProfitPerMonthUsd * AVG_RETENTION_MONTHS;
  const targetArrUsd = TARGET_CLIENTS * ARPU_FULL_STACK_USD;
  return {
    runRateArrUsd: ACTIVE_USERS * ARPU_TODAY_USD,
    grossProfitPerYearUsd,
    grossProfitPerMonthUsd,
    cacPaybackMonths: CAC_USD / grossProfitPerMonthUsd,
    ltvUsd,
    ltvToCac: ltvUsd / CAC_USD,
    targetArrUsd,
    targetShareOfSam: targetArrUsd / SAM_USD,
  };
}

export const UNIT_ECONOMICS = computeUnitEconomics();

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export const fmtUsd = (value: number): string => usd.format(value);
export const fmtOneDecimal = (value: number): string => value.toFixed(1);
export const fmtPct = (ratio: number, digits = 2): string => `${(ratio * 100).toFixed(digits)}%`;
