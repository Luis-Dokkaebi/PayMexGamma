import { ArrSimulator } from "@/components/ArrSimulator";
import { BrandIcon } from "@/components/BrandLogo";
import { Evolution } from "@/components/Evolution";
import { FourFits } from "@/components/FourFits";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";
import { Memorandum } from "@/components/Memorandum";
import { Section } from "@/components/Section";
import { Vc2027 } from "@/components/Vc2027";
import { APP_URL } from "@/lib/content";
import { OrquestacionN4 } from "@/components/OrquestacionN4";
import { DualidadN4 } from "@/components/DualidadN4";
import { VentureN4 } from "@/components/VentureN4";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <VentureN4 venture="09" />
        <OrquestacionN4 sitio="Pay Mex Gamma" modulo="Memorándum y evolución autoevolutiva" />
        <DualidadN4 sitio="Pay Mex Gamma" modulo="Memorándum y evolución autoevolutiva" />
        <Hero />
        <Evolution />
        <Section
          id="four-fits"
          index="03"
          eyebrow="The Four Fits · adaptado a Pay Mex"
          title="Auditoría de los cuatro encajes fundamentales"
          intro="Cómo engranamos mercado, producto, canal y modelo desde esta etapa temprana, con la cohorte fundadora como evidencia."
        >
          <FourFits />
          <div className="mt-8">
            <ArrSimulator />
          </div>
        </Section>
        <Vc2027 />
        <Section
          id="memorandum"
          index="05"
          eyebrow="Memorándum de inversión · Estándar 2027"
          title="Memorándum y diagnóstico VC — prellenado para Pay Mex"
          intro="Documento ejecutivo con la realidad actual: 13 usuarios, etapa Pre-Seed y ruta hacia Seed / Serie A. Cópialo a Google Docs, descárgalo en Markdown o guarda nuevas versiones."
        >
          <Memorandum />
        </Section>
        <Section
          id="data-room"
          index="06"
          eyebrow="Data Room · Cohortes"
          title="Solicita reunión y acceso a cohortes y Data Room"
          intro="Para inversionistas ángeles y fondos VC. Compartimos métricas unitarias reales de la cohorte fundadora bajo solicitud."
        >
          <LeadForm />
        </Section>
      </main>
      <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 font-mono text-xs text-slate-500">
          <span className="flex items-center gap-3">
            <BrandIcon className="h-8 w-auto" />
            © 2026 Pay Mex · Trade · Safe · Bank · Solution · Orquestado por KiiLONOVA
          </span>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-emerald">
            pay-mex-swarm.vercel.app
          </a>
        </div>
        <p className="mx-auto mt-4 max-w-6xl px-5 text-[11px] leading-relaxed text-slate-500">
          Este sitio no constituye una oferta pública de valores. Las metas y proyecciones son estimaciones sujetas a riesgo.
          Los servicios financieros y de seguros se prestan únicamente mediante instituciones y participantes regulados autorizados.
        </p>
      </footer>
    </>
  );
}
