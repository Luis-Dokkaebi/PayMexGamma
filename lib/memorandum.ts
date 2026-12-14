/** Memorándum de inversión prellenado (versión base, editable y versionable vía Supabase). */

import {
  ARPU_FULL_STACK_USD,
  ARPU_TODAY_USD,
  AVG_RETENTION_MONTHS,
  CAC_USD,
  GROSS_MARGIN_TODAY,
  TARGET_CLIENTS,
  UNIT_ECONOMICS as UE,
  fmtOneDecimal,
  fmtPct,
  fmtUsd,
} from "./unitEconomics";

export const MEMORANDUM_TITLE = "Memorándum de Inversión y Diagnóstico VC (Estándar 2027) — Pay Mex";

export const MEMORANDUM_BASE = `MEMORÁNDUM DE INVERSIÓN Y DIAGNÓSTICO VC (ESTÁNDAR 2027)
Proyecto / Startup: Pay Mex (Ecosistema Global Commerce & Financial Intelligence)
Etapa: Pre-Seed (Validación Operativa con 13 Clientes Activos) -> Ronda Seed
Fecha: Diciembre 2026 / Proyección 2027

1. RESUMEN EJECUTIVO Y TESIS DE INVERSIÓN
- Problema: Miles de comerciantes y pymes en México pierden hasta 25% de su margen al importar de China debido a intermediarios opacos, falta de verificación en fábrica, volatilidad cambiaria USD/MXN y descontrol en sus inventarios.
- Solución: Una aplicación móvil integral donde el comerciante compra mercancía verificada en China con costo puesto en piso garantizado y la recibe en México, evolucionando hacia cobertura cambiaria actuarial (Safe), pagos internacionales (Bank) y digitalización de inventarios con agentes de IA (Solution).
- Ventaja Injusta (Moat 2027): Integración vertical entre operación física en China, captura de datos propietarios de compra/inventario dentro de la app (System of Record) y un núcleo matemático/actuarial en Rust, C++ y ROOT que automatiza precios, riesgos y logística.

2. AUDITORÍA DE LOS 4 ENCAJES (FOUR FITS FRAMEWORK)
A. Market-Product Fit (Validación de Valor)
- Tamaño de Mercado (TAM / SAM / SOM): $114B USD (Importaciones China-México) / $18B USD (Segmento Pyme y Comercio) / $180M USD (SOM inicial 3 años).
- Métrica de Retención (Cohortes): Seguimiento estrecho de la cohorte fundadora de 13 usuarios activos; enfoque en tasa de recompra trimestral (>65%) y Test de Sean Ellis (>40%).
- Frecuencia de uso: Mensual / Por ciclo de reabastecimiento de inventario.
- Evidencia de tracción: 13 usuarios activos reales comprando productos de China y recibiendo distribución mediante la app móvil de Pay Mex (pay-mex-swarm.vercel.app).

B. Product-Channel Fit (Distribución)
- Canal Principal de Adquisición: Venta directa consultiva B2B, referidos de comerciantes actuales y prospección en centros mayoristas/distribuidores.
- ¿Por qué el producto encaja con este canal?: Comprar mercancía en Asia requiere confianza inicial; una vez que el comerciante recibe su primer pedido sin fricción en la app, la plataforma retiene sus siguientes órdenes de forma recurrente.

C. Channel-Model Fit (Economía del CAC)
- Ticket Promedio / ARPU: ~${fmtUsd(ARPU_TODAY_USD)} USD al año en ingresos netos por comerciante activo (margen comercial + logística, escalando a ${fmtUsd(ARPU_FULL_STACK_USD)} USD/año al sumar coberturas y financiamiento).
- Margen bruto sobre ingreso neto: ~${fmtPct(GROSS_MARGIN_TODAY, 0)} => utilidad bruta de ~${fmtUsd(UE.grossProfitPerYearUsd)} USD/año (~${fmtUsd(UE.grossProfitPerMonthUsd)} USD/mes) por comerciante.
- CAC (Costo de Adquisición de Cliente): ~${fmtUsd(CAC_USD)} USD (prospección directa y onboarding personalizado).
- CAC Payback Period: ~${fmtOneDecimal(UE.cacPaybackMonths)} meses sobre utilidad bruta (${fmtUsd(CAC_USD)} / ~${fmtUsd(UE.grossProfitPerMonthUsd)} mensuales) (Meta interna: < 6 meses; Meta VC: < 12 meses).
- Relación LTV : CAC: ~${fmtOneDecimal(UE.ltvToCac)} : 1 (LTV ~${fmtUsd(UE.ltvUsd)} en utilidad bruta, asumiendo retención promedio de ${AVG_RETENTION_MONTHS} meses) (Meta interna: ≥ 4:1; Meta VC: ≥ 3:1).
- Supuestos a validar con la cohorte fundadora: margen bruto del ${fmtPct(GROSS_MARGIN_TODAY, 0)} y retención promedio de ${AVG_RETENTION_MONTHS} meses.

D. Model-Market Fit (Escalabilidad)
- Ecuación de los $100M ARR: Necesitamos ${TARGET_CLIENTS.toLocaleString("en-US")} comerciantes y pymes activas generando un ingreso neto promedio de ${fmtUsd(ARPU_FULL_STACK_USD)} USD/año (combinando Trade, Safe, Bank y Solution) = ${fmtUsd(UE.targetArrUsd)} USD ARR, equivalente a ~${fmtPct(UE.targetShareOfSam)} del SAM ($18B USD) en valor.

3. MÉTRICAS DE EFICIENCIA Y GOBERNANZA (EXIGENCIAS 2027)
| Indicador Clave | Estado Actual (Base 13 Usuarios) | Meta Estándar VC 2027 (Serie A) |
|---|---|---|
| ARR / Ingresos Anualizados | ~${fmtUsd(UE.runRateArrUsd)} USD run-rate inicial (13 usuarios × ${fmtUsd(ARPU_TODAY_USD)}) | Crecimiento > 3x anual hacia $2.5M+ ARR |
| Margen Bruto (%) | ~${fmtPct(GROSS_MARGIN_TODAY, 0)} sobre ingreso neto en comercio físico / >78% proyectado en capas SaaS y Safe | > 75% combinado en módulos digitales y riesgo |
| Net Dollar Retention (NDR) | En medición (expansión por tamaño de pedido y cross-sell) | > 110% (expansión dentro de clientes actuales) |
| Burn Multiple | < 1.0x (operación autofinanciada por margen comercial) | < 1.5x estándar VC; meta interna < 1.2x (Capital quemado / Nuevo ARR) |
| ARR por Empleado | Operación ultra-ligera automatizada con agentes KiiLONOVA | > $250k USD (Alta automatización) |

4. RIESGOS CLAVE Y PLAN DE MITIGACIÓN
1. Riesgo de Adquisición (CAC): Si escalar más allá de los primeros 100 comerciantes encarece la venta directa, activaremos adquisición Product-Led mediante una calculadora gratuita de costo de importación desde China dentro de la app.
2. Riesgo Regulatorio / Operativo: Retrasos aduanales o fluctuaciones bruscas USD/MXN. Mitigación: Inspección previa en fábrica en China, motores actuariales en Rust/C++/ROOT para fijar márgenes protegidos y operación financiera/aseguradora estrictamente mediante instituciones reguladas autorizadas.
3. Uso de Fondos (Runway 18-24 meses - Ronda Pre-Seed/Seed): 45% Ingeniería de Producto, Núcleo Rust/C++ y Agentes KiiLONOVA; 35% Crecimiento y Adquisición de Comerciantes; 20% Operaciones Logísticas y Cumplimiento.
`;

/** Convierte el texto plano del memorándum a Markdown con encabezados. */
export function memorandumToMarkdown(text: string): string {
  return text
    .split("\n")
    .map((line, index) => {
      if (index === 0) return `# ${line}`;
      if (/^\d\.\s+[A-ZÁÉÍÓÚÑ ()0-9/:-]+$/.test(line)) return `## ${line}`;
      if (/^[A-D]\.\s/.test(line)) return `### ${line}`;
      return line;
    })
    .join("\n");
}
