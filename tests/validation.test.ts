import { describe, expect, test } from "vitest";
import { validateLead, validateMemorandum } from "@/lib/validation";

const validLead = {
  name: "  Ana Ruiz ",
  firm: "Fondo Norte",
  email: "ANA@FONDO.MX",
  stage_interest: "seed",
  notes: "",
};

describe("validateLead", () => {
  test("acepta y normaliza un lead válido", () => {
    const result = validateLead(validLead);
    expect(result).toEqual({
      ok: true,
      data: { name: "Ana Ruiz", firm: "Fondo Norte", email: "ana@fondo.mx", stage_interest: "seed", notes: null },
    });
  });

  test("rechaza cuerpo no objeto", () => {
    expect(validateLead(null).ok).toBe(false);
    expect(validateLead([]).ok).toBe(false);
  });

  test("reporta email, nombre y etapa inválidos", () => {
    const result = validateLead({ name: "A", email: "no-email", stage_interest: "ipo" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toHaveLength(3);
  });

  test("rechaza notas demasiado largas", () => {
    const result = validateLead({ ...validLead, notes: "x".repeat(2_001) });
    expect(result.ok).toBe(false);
  });

  test("ignora tipos no string", () => {
    const result = validateLead({ ...validLead, firm: 42 });
    expect(result.ok && result.data.firm).toBeNull();
  });
});

describe("validateMemorandum", () => {
  test("acepta memorándum válido", () => {
    const result = validateMemorandum({ title: "Memo v2", content: "x".repeat(30), author: "" });
    expect(result).toEqual({ ok: true, data: { title: "Memo v2", content: "x".repeat(30), author: null } });
  });

  test("rechaza título y contenido vacíos", () => {
    const result = validateMemorandum({ title: "", content: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toHaveLength(2);
  });

  test("rechaza cuerpo no objeto", () => {
    expect(validateMemorandum("hola").ok).toBe(false);
  });
});
