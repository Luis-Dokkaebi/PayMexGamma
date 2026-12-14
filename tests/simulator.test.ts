import { describe, expect, test } from "vitest";
import {
  MAX_ARPU_USD,
  MAX_CLIENTS,
  MIN_ARPU_USD,
  MIN_CLIENTS,
  SLIDER_STEPS,
  TARGET_ARR_USD,
  clientsToSlider,
  computeArrScenario,
  formatInt,
  formatUsd,
  formatUsdCompact,
  sliderToClients,
} from "@/lib/simulator";
import { MEMORANDUM_BASE, memorandumToMarkdown } from "@/lib/memorandum";

describe("computeArrScenario", () => {
  test("cohorte fundadora: 13 clientes × $3,200 = $41,600 ARR", () => {
    const s = computeArrScenario(13, 3_200);
    expect(s.arrUsd).toBe(41_600);
    expect(s.multipleOfToday).toBe(1);
  });

  test("ecuación objetivo: 12,500 × $8,000 = $100M y 100% de progreso", () => {
    const s = computeArrScenario(12_500, 8_000);
    expect(s.arrUsd).toBe(TARGET_ARR_USD);
    expect(s.progressToTarget).toBe(1);
    expect(s.clientsForTarget).toBe(12_500);
  });

  test("clientes necesarios para Serie A ($2.5M) a ARPU $3,200", () => {
    expect(computeArrScenario(100, 3_200).clientsForSeriesA).toBe(782);
  });

  test("limita entradas fuera de rango", () => {
    const low = computeArrScenario(0, 100);
    expect(low.clients).toBe(MIN_CLIENTS);
    expect(low.arpuUsd).toBe(MIN_ARPU_USD);
    const high = computeArrScenario(1e9, 1e9);
    expect(high.clients).toBe(MAX_CLIENTS);
    expect(high.arpuUsd).toBe(MAX_ARPU_USD);
  });
});

describe("slider logarítmico", () => {
  test("extremos mapean a 13 y 12,500", () => {
    expect(sliderToClients(0)).toBe(MIN_CLIENTS);
    expect(sliderToClients(SLIDER_STEPS)).toBe(MAX_CLIENTS);
    expect(sliderToClients(-5)).toBe(MIN_CLIENTS);
  });

  test("clientsToSlider es la inversa aproximada", () => {
    for (const clients of [13, 100, 782, 5_000, 12_500]) {
      const back = sliderToClients(clientsToSlider(clients));
      expect(Math.abs(back - clients) / clients).toBeLessThan(0.01);
    }
  });

  test("clientsToSlider limita fuera de rango", () => {
    expect(clientsToSlider(1)).toBe(0);
    expect(clientsToSlider(1e9)).toBe(SLIDER_STEPS);
  });
});

describe("formato", () => {
  test("formatea USD y enteros", () => {
    expect(formatUsd(41_600)).toBe("$41,600");
    expect(formatUsdCompact(100_000_000)).toBe("$100M");
    expect(formatInt(12_500)).toBe("12,500");
  });
});


describe("memorandumToMarkdown", () => {
  test("convierte título, secciones y encajes en encabezados", () => {
    const md = memorandumToMarkdown(MEMORANDUM_BASE);
    expect(md.startsWith("# MEMORÁNDUM DE INVERSIÓN")).toBe(true);
    expect(md).toContain("## 1. RESUMEN EJECUTIVO Y TESIS DE INVERSIÓN");
    expect(md).toContain("### A. Market-Product Fit (Validación de Valor)");
    expect(md).toContain("| ARR / Ingresos Anualizados |");
  });
});
