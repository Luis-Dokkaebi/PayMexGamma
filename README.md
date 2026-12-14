# PayMexGamma — Pay Mex Capital

Sitio para inversionistas Pre-Seed / Seed (estándar VC 2027) de **Pay Mex**: de 13 comerciantes reales importando de China a infraestructura B2B de comercio y finanzas (Trade, Safe, Bank, Solution + KiiLONOVA).

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lucide React · Supabase · Vercel.

## Secciones

1. **Hero** — 13 clientes reales China → México, KPIs de honestidad radical y CTAs.
2. **Evolución** — Trade (hoy) → Safe → Bank → Solution + KiiLONOVA.
3. **Four Fits** — pestañas A–D, tabla de cohorte (Supabase) y simulador de la ecuación de $100M ARR.
4. **VC 2027** — eficiencia de capital, moat frente a IA genérica, AI-native.
5. **Memorándum** — prellenado; copiar para Google Docs, descargar Markdown, editar y versionar en Supabase.
6. **Data Room** — formulario de inversionistas (`investor_leads`).

## Estructura

```
app/
  layout.tsx, page.tsx, globals.css
  api/leads/route.ts         POST  → investor_leads
  api/memorandums/route.ts   GET (versiones) / POST (requiere x-admin-token)
  api/cohort/route.ts        GET   → cohort_metrics
components/                  Secciones y widgets (cliente donde hay interacción)
lib/                         Contenido, memorándum, simulador, validación, HTTP, rate limit, Supabase
supabase/schema.sql          Tablas, trigger de versionado, RLS y semilla (13 usuarios)
tests/                       Vitest (unitarios de lib/)
```

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # completa las variables
npm run dev
```

### Supabase

1. Crea un proyecto en Supabase.
2. En **SQL Editor** ejecuta `supabase/schema.sql`.
3. Copia `Project URL` y `service_role key` a `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`.
4. Carga métricas reales en `cohort_metrics` conforme se midan (la semilla solo registra los 13 usuarios activos; el resto queda `NULL` = "En medición").

Sin variables de Supabase el sitio funciona: la cohorte muestra la línea base, el memorándum muestra la versión base y el formulario responde 503.

### Seguridad

- La `service_role key` solo se usa en API routes del servidor; RLS bloquea todo acceso directo desde el navegador.
- Guardar versiones del memorándum exige `MEMO_ADMIN_TOKEN` (comparación en tiempo constante).
- Validación de entradas, verificación de origen (CSRF básico) y rate limiting en memoria por instancia.

### Vercel

```bash
npx vercel link --project paymexgamma
npx vercel env add SUPABASE_URL production
npx vercel env add SUPABASE_SERVICE_ROLE_KEY production
npx vercel env add MEMO_ADMIN_TOKEN production
npx vercel deploy --prod
```

## Scripts

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run typecheck` | Verificación de tipos |
| `npm test` / `npm run test:coverage` | Tests unitarios (umbral 80%) |
