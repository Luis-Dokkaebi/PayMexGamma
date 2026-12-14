/** Contenido editorial del sitio. Fuente única para las secciones. */

import { CAC_USD, UNIT_ECONOMICS as UE, fmtOneDecimal, fmtPct, fmtUsd } from "./unitEconomics";

export const APP_URL = "https://pay-mex-swarm.vercel.app";

export const NAV_ITEMS = [
  { href: "#hero", label: "Inicio" },
  { href: "#evolucion", label: "Evolución" },
  { href: "#four-fits", label: "Four Fits" },
  { href: "#vc-2027", label: "VC 2027" },
  { href: "#memorandum", label: "Memorándum" },
  { href: "#data-room", label: "Data Room" },
] as const;

export const HERO = {
  eyebrow: "Pre-Seed · Validación inicial de tracción · Diciembre 2026",
  headline:
    "Pay Mex: Empezamos resolviendo la importación desde China para 13 comerciantes. Estamos construyendo el sistema operativo del comercio y las finanzas B2B.",
  subheadline:
    "Validación real en campo hoy: compramos en China, consolidamos carga y distribuimos mediante nuestra app móvil. Mañana: la infraestructura integral que digitaliza inventarios (Solution), abastece mercancía (Trade), liquida pagos (Bank) y cubre riesgos cambiarios y logísticos con motores actuariales en Rust y C++ (Safe).",
  kpis: [
    { value: "13", label: "Usuarios Activos", detail: "Cohorte Fundadora / Tracción Validada" },
    { value: "100%", label: "Enfoque China → México", detail: "Sourcing directo y distribución vía App Pay Mex" },
    { value: "4", label: "Divisiones Conectadas", detail: "Trade, Safe, Bank, Solution + Orquestador KiiLONOVA" },
    { value: "Rust · C++ · ROOT", label: "Núcleo Cuantitativo", detail: "En desarrollo: riesgo actuarial, landed cost y baja latencia" },
  ],
} as const;

export type DivisionKey = "trade" | "safe" | "bank" | "solution";

export const EVOLUTION: readonly {
  readonly key: DivisionKey;
  readonly step: string;
  readonly status: string;
  readonly title: string;
  readonly body: string;
}[] = [
  {
    key: "trade",
    step: "01 · HOY",
    status: "Operando · 13 usuarios",
    title: "Pay Mex Trade — Tracción con 13 usuarios",
    body: "Compramos productos en China, verificamos proveedores, consolidamos mercancía, gestionamos aduanas/impuestos y distribuimos al comprador mexicano directamente desde la app móvil de Pay Mex.",
  },
  {
    key: "safe",
    step: "02 · SIGUIENTE",
    status: "En implementación",
    title: "Pay Mex Safe — Blindaje Actuarial",
    body: "Al importar de China, nuestros 13 usuarios sufren por la volatilidad del dólar (USD/MXN) y el riesgo de mercancía en tránsito. Estamos implementando motores en Rust, C++ y ROOT (Monte Carlo, VaR/CVaR, GARCH, teoría de ruina) para ofrecer precios fijos protegidos en pesos mexicanos y protección de carga (distinguiendo pólizas de aseguradoras autorizadas de garantías comerciales propias).",
  },
  {
    key: "bank",
    step: "03 · CAPA FINANCIERA",
    status: "Diseño · vía instituciones reguladas",
    title: "Pay Mex Bank — Pagos y Capital de Trabajo",
    body: "Centralizar los pagos a proveedores chinos, dispersión nacional (SPEI) y líneas de factoraje para que nuestros compradores resurtan más rápido, operando estrictamente mediante instituciones financieras y participantes regulados autorizados.",
  },
  {
    key: "solution",
    step: "04 · SOFTWARE Y DATOS",
    status: "En construcción · 33 agentes",
    title: "Pay Mex Solution + KiiLONOVA",
    body: "Nuestros clientes llevan su inventario en libretas o hojas de Excel rotas. Con nuestros 33 agentes en KiiLONOVA (OCR, PLN, limpieza y normalización de datos), digitalizamos sus catálogos y órdenes de compra para que la app de Pay Mex prediga cuándo necesitan volver a pedir mercancía de China.",
  },
];

export interface FitBlock {
  readonly label: string;
  readonly text: string;
}

export interface Fit {
  readonly id: "A" | "B" | "C" | "D";
  readonly tab: string;
  readonly title: string;
  readonly blocks: readonly FitBlock[];
}

export const FOUR_FITS: readonly Fit[] = [
  {
    id: "A",
    tab: "Market-Product",
    title: "Market-Product Fit — Validación con los 13 usuarios",
    blocks: [
      {
        label: "El problema urgente",
        text: "Un comerciante o pyme en México que quiere comprar en China pierde dinero por estafas de proveedores, costos ocultos de aduana, tiempos muertos y fluctuaciones del tipo de cambio.",
      },
      {
        label: "Nuestra solución",
        text: "Una sola app donde el usuario pide mercancía de China con costo total claro y la recibe en México sin lidiar con cinco intermediarios.",
      },
      {
        label: "Cómo lo medimos hoy",
        text: "Recompra recurrente (retención de cohorte), frecuencia de pedido por ciclo de inventario y el Test de Sean Ellis: buscamos que >40% de los 13 comerciantes digan que estarían “muy decepcionados” si desaparece la app y tuvieran que volver a importar solos.",
      },
    ],
  },
  {
    id: "B",
    tab: "Product-Channel",
    title: "Product-Channel Fit",
    blocks: [
      {
        label: "Por qué nuestro canal actual encaja",
        text: "Hoy somos una operación de alto contacto donde gestionamos compras en China y entrega en México. El producto encaja con venta directa B2B personalizada, referidos entre comerciantes del mismo gremio y demostraciones prácticas de cotización de mercancía.",
      },
      {
        label: "Evolución del canal",
        text: "A medida que automaticemos el cotizador de costo puesto en piso (Landed Cost) dentro de la app, el producto habilitará adquisición orgánica (Product-Led Growth): cualquier importador calcula su margen antes de pagar.",
      },
    ],
  },
  {
    id: "C",
    tab: "Channel-Model",
    title: "Channel-Model Fit — Economía del CAC y ARPU",
    blocks: [
      {
        label: "Ingreso actual",
        text: "Margen comercial y comisión logística por cada pedido importado de China. Si un comerciante promedio importa $3,000 a $8,000 USD por embarque y repite 4 veces al año, el ARPU anual por cliente activo ronda entre $1,800 y $4,500 USD (margen comercial + logística + futuras coberturas).",
      },
      {
        label: "Adquisición",
        text: `CAC de ~${fmtUsd(CAC_USD)} USD (meta < $350) basado en prospección directa enfocada y referidos de nuestros 13 clientes actuales. CAC Payback estimado de ~${fmtOneDecimal(UE.cacPaybackMonths)} meses sobre utilidad bruta y LTV:CAC de ~${fmtOneDecimal(UE.ltvToCac)}:1 (meta interna: payback < 6 meses, LTV:CAC ≥ 4:1).`,
      },
    ],
  },
  {
    id: "D",
    tab: "Model-Market",
    title: "Model-Market Fit — Escalabilidad hacia $100M ARR",
    blocks: [
      {
        label: "La ecuación de escala",
        text: "México importa más de $110,000 millones de dólares anuales desde China. No necesitamos capturar a todo el país para construir una compañía de $100M USD de ingresos anualizados.",
      },
      {
        label: "Ecuación objetivo",
        text: `12,500 comerciantes y pymes activas realizando compras recurrentes, coberturas cambiarias (Safe) y pagos (Bank) con un ingreso neto promedio de $8,000 USD/año = $100,000,000 USD ARR (~${fmtPct(UE.targetShareOfSam)} del SAM de $18B USD en valor).`,
      },
    ],
  },
];

export const VC_2027 = [
  {
    key: "efficiency",
    title: "Eficiencia de capital y unit economics sanos",
    subtitle: "Cero subsidios a pérdida",
    body: "Cada compra que hacemos en China para nuestros 13 usuarios se opera con margen positivo desde el primer embarque. No quemamos capital de inversionistas para regalar fletes: lo usamos para automatizar software, ingeniería en Rust/C++ y capital de trabajo rotativo.",
    targets: ["LTV:CAC ≥ 4:1", "CAC Payback < 6 meses", "Burn Multiple < 1.2x"],
  },
  {
    key: "moat",
    title: "Defendibilidad frente a la IA genérica",
    subtitle: "Moat físico + datos + núcleo cuantitativo",
    body: "Un modelo de lenguaje genérico no puede negociar en una fábrica de Guangzhou, consolidar un contenedor LCL, liberar un pedimento en aduana mexicana ni ejecutar coberturas actuariales en microsegundos.",
    targets: [
      "(a) Relación física y operativa con fábricas en China",
      "(b) Historial transaccional e inventarios en la app (System of Record)",
      "(c) Núcleo propietario actuarial y de baja latencia en Rust, C++ y ROOT",
    ],
  },
  {
    key: "ai",
    title: "AI-Native y margen bruto real",
    subtitle: ">75% en software y servicios financieros",
    body: "La arquitectura multiagente KiiLONOVA (OCR para facturas chinas y pedimentos, limpieza de datos y automatización de cotizaciones) permite que un equipo pequeño atienda a cientos de importadores sin multiplicar la nómina operativa.",
    targets: ["Margen bruto > 75% en capas digitales", "ARR por empleado > $250,000 USD al escalar"],
  },
] as const;
