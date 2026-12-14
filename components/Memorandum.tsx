"use client";

import { Check, Copy, Download, History, Save } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { MEMORANDUM_BASE, MEMORANDUM_TITLE, memorandumToMarkdown } from "@/lib/memorandum";

interface MemoVersion {
  readonly id: string;
  readonly version: number;
  readonly title: string;
  readonly content: string;
  readonly author: string | null;
  readonly created_at: string;
}

type Notice = { readonly kind: "ok" | "error"; readonly text: string } | null;

const BASE_VERSION: MemoVersion = {
  id: "base",
  version: 0,
  title: MEMORANDUM_TITLE,
  content: MEMORANDUM_BASE,
  author: "Pay Mex",
  created_at: "2026-12-01T00:00:00.000Z",
};

function downloadMarkdown(content: string, version: number): void {
  const blob = new Blob([memorandumToMarkdown(content)], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pay-mex-memorandum-vc-2027-v${version}.md`;
  link.click();
  URL.revokeObjectURL(url);
}

export function Memorandum() {
  const [versions, setVersions] = useState<readonly MemoVersion[]>([BASE_VERSION]);
  const [selected, setSelected] = useState<MemoVersion>(BASE_VERSION);
  const [draft, setDraft] = useState(MEMORANDUM_BASE);
  const [editing, setEditing] = useState(false);
  const [adminToken, setAdminToken] = useState("");
  const [author, setAuthor] = useState("");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const loadVersions = useCallback(async () => {
    try {
      const res = await fetch("/api/memorandums");
      const body = await res.json();
      if (!body.success) throw new Error(body.error);
      const saved: readonly MemoVersion[] = body.data.versions;
      setVersions([...saved, BASE_VERSION]);
      if (saved.length > 0) {
        setSelected(saved[0]);
        setDraft(saved[0].content);
      }
    } catch {
      setNotice({ kind: "error", text: "No pudimos cargar versiones guardadas; se muestra la versión base." });
    }
  }, []);

  useEffect(() => {
    void loadVersions();
  }, [loadVersions]);

  const selectVersion = (id: string) => {
    const found = versions.find((v) => v.id === id);
    if (!found) return;
    setSelected(found);
    setDraft(found.content);
    setEditing(false);
  };

  const copyForDocs = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      setNotice({ kind: "error", text: "Tu navegador bloqueó el portapapeles. Selecciona el texto y cópialo manualmente." });
    }
  };

  const save = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/memorandums", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-token": adminToken },
        body: JSON.stringify({ title: MEMORANDUM_TITLE, content: draft, author }),
      });
      const body = await res.json();
      if (!body.success) throw new Error(body.error ?? "Error al guardar.");
      setNotice({ kind: "ok", text: `Versión ${body.data.version} guardada.` });
      setEditing(false);
      await loadVersions();
    } catch (err) {
      setNotice({ kind: "error", text: err instanceof Error ? err.message : "Error al guardar." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <label className="flex items-center gap-2 font-mono text-xs text-slate-500">
          <History className="h-4 w-4" aria-hidden />
          <span className="sr-only">Versión</span>
          <select value={selected.id} onChange={(e) => selectVersion(e.target.value)} className="input w-auto py-1 font-mono text-xs">
            {versions.map((v) => (
              <option key={v.id} value={v.id}>
                {v.version === 0 ? "Base (Dic 2026)" : `v${v.version} · ${v.created_at.slice(0, 10)}${v.author ? ` · ${v.author}` : ""}`}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={copyForDocs} className="btn-secondary py-2">
            {copied ? <Check className="h-4 w-4 text-emerald" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado" : "Copiar para Google Docs"}
          </button>
          <button type="button" onClick={() => downloadMarkdown(draft, selected.version)} className="btn-secondary py-2">
            <Download className="h-4 w-4" /> Descargar Markdown
          </button>
          <button type="button" onClick={() => setEditing((e) => !e)} className="btn-secondary py-2">
            {editing ? "Cancelar edición" : "Editar"}
          </button>
        </div>
      </div>

      {editing ? (
        <div className="space-y-4 p-5">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={28}
            className="input font-mono text-xs leading-relaxed"
            aria-label="Contenido del memorándum"
          />
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <input className="input" placeholder="Autor (opcional)" value={author} onChange={(e) => setAuthor(e.target.value)} maxLength={120} />
            <input
              className="input"
              type="password"
              placeholder="Token de administrador"
              value={adminToken}
              onChange={(e) => setAdminToken(e.target.value)}
              autoComplete="off"
            />
            <button type="button" onClick={save} disabled={saving || adminToken.length === 0} className="btn-primary">
              <Save className="h-4 w-4" /> {saving ? "Guardando…" : "Guardar nueva versión"}
            </button>
          </div>
        </div>
      ) : (
        <pre className="max-h-[640px] overflow-auto whitespace-pre-wrap p-5 font-mono text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-300">
          {draft}
        </pre>
      )}

      {notice ? (
        <p role="status" className={`border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800 ${notice.kind === "ok" ? "text-emerald" : "text-amber"}`}>
          {notice.text}
        </p>
      ) : null}
    </div>
  );
}
