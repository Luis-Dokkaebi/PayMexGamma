import { describe, expect, test } from "vitest";
import { MEMORANDUM_BASE } from "@/lib/memorandum";
import { UNIT_ECONOMICS, fmtOneDecimal, fmtPct, fmtUsd } from "@/lib/unitEconomics";
import { FOUR_FITS } from "@/lib/content";

describe("unit economics", () => {
  test("cifras derivadas son coherentes", () => {
    expect(UNIT_ECONOMICS.runRateArrUsd).toBe(41_600);
    expect(UNIT_ECONOMICS.grossProfitPerYearUsd).toBeCloseTo(896);
    expect(UNIT_ECONOMICS.grossProfitPerMonthUsd).toBeCloseTo(74.67, 2);
    expect(UNIT_ECONOMICS.cacPaybackMonths).toBeCloseTo(4.29, 2);
    expect(UNIT_ECONOMICS.ltvUsd).toBeCloseTo(1_792);
    expect(UNIT_ECONOMICS.ltvToCac).toBeCloseTo(5.6);
    expect(UNIT_ECONOMICS.targetArrUsd).toBe(100_000_000);
    expect(UNIT_ECONOMICS.targetShareOfSam).toBeCloseTo(0.005556, 6);
  });

  test("formatos", () => {
    expect(fmtUsd(1_792)).toBe("$1,792");
    expect(fmtOneDecimal(4.2857)).toBe("4.3");
    expect(fmtPct(0.005556)).toBe("0.56%");
    expect(fmtPct(0.28, 0)).toBe("28%");
  });
});

describe("memorándum coherente con unit economics", () => {
  test("usa los valores calculados", () => {
    expect(MEMORANDUM_BASE).toContain("CAC Payback Period: ~4.3 meses");
    expect(MEMORANDUM_BASE).toContain("~5.6 : 1");
    expect(MEMORANDUM_BASE).toContain("~0.56% del SAM");
    expect(MEMORANDUM_BASE).toContain("~$41,600 USD run-rate");
  });

  test("no contiene las cifras inconsistentes anteriores", () => {
    for (const stale of ["~2 a 3 meses", "> 6 : 1", "1.2% de nuestro mercado"]) {
      expect(MEMORANDUM_BASE).not.toContain(stale);
    }
  });

  test("el sitio repite el mismo payback y la misma participación del SAM", () => {
    const text = FOUR_FITS.flatMap((f) => f.blocks.map((b) => b.text)).join(" ");
    expect(text).toContain("~4.3 meses");
    expect(text).toContain("~0.56% del SAM");
    expect(text).not.toContain("menor a 3 meses");
    expect(text).not.toContain("1.5% de las pymes");
  });
});
