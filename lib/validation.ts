/** Validación de entradas en el borde del sistema (API routes). */

export const STAGE_INTERESTS = ["angel", "pre-seed", "seed", "series-a", "other"] as const;
export type StageInterest = (typeof STAGE_INTERESTS)[number];

export interface LeadInput {
  readonly name: string;
  readonly firm: string | null;
  readonly email: string;
  readonly stage_interest: StageInterest;
  readonly notes: string | null;
}

export interface MemorandumInput {
  readonly title: string;
  readonly content: string;
  readonly author: string | null;
}

export type ValidationResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly errors: readonly string[] };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = {
  name: 120,
  firm: 160,
  email: 254,
  notes: 2_000,
  title: 200,
  content: 50_000,
  author: 120,
} as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  return typeof value === "string" ? value.trim() : "";
}

function optional(value: string): string | null {
  return value.length > 0 ? value : null;
}

function checkLength(errors: string[], label: string, value: string, max: number): void {
  if (value.length > max) errors.push(`${label} excede ${max} caracteres.`);
}

export function validateLead(input: unknown): ValidationResult<LeadInput> {
  if (!isRecord(input)) return { ok: false, errors: ["Cuerpo de solicitud inválido."] };

  const name = readString(input, "name");
  const firm = readString(input, "firm");
  const email = readString(input, "email").toLowerCase();
  const stage = readString(input, "stage_interest");
  const notes = readString(input, "notes");
  const errors: string[] = [];

  if (name.length < 2) errors.push("Nombre requerido.");
  if (!EMAIL_RE.test(email)) errors.push("Email inválido.");
  if (!(STAGE_INTERESTS as readonly string[]).includes(stage)) errors.push("Etapa de interés inválida.");
  checkLength(errors, "Nombre", name, LIMITS.name);
  checkLength(errors, "Firma", firm, LIMITS.firm);
  checkLength(errors, "Email", email, LIMITS.email);
  checkLength(errors, "Notas", notes, LIMITS.notes);

  if (errors.length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: {
      name,
      firm: optional(firm),
      email,
      stage_interest: stage as StageInterest,
      notes: optional(notes),
    },
  };
}

export function validateMemorandum(input: unknown): ValidationResult<MemorandumInput> {
  if (!isRecord(input)) return { ok: false, errors: ["Cuerpo de solicitud inválido."] };

  const title = readString(input, "title");
  const content = readString(input, "content");
  const author = readString(input, "author");
  const errors: string[] = [];

  if (title.length < 3) errors.push("Título requerido.");
  if (content.length < 20) errors.push("Contenido demasiado corto.");
  checkLength(errors, "Título", title, LIMITS.title);
  checkLength(errors, "Contenido", content, LIMITS.content);
  checkLength(errors, "Autor", author, LIMITS.author);

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, data: { title, content, author: optional(author) } };
}
