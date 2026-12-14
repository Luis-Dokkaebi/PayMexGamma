import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://paymexgamma.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pay Mex Capital — Pre-Seed · Memorándum VC 2027",
  description:
    "De 13 comerciantes reales importando de China a infraestructura B2B de comercio y finanzas: Trade, Safe, Bank y Solution orquestados por KiiLONOVA.",
  openGraph: {
    title: "Pay Mex Capital — Pre-Seed",
    description: "13 usuarios activos reales. Ruta matemática hacia Seed y Serie A.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
};

/** Aplica el tema guardado antes de pintar (oscuro por defecto). */
const themeScript = `(function(){try{var t=localStorage.getItem('pm-theme');if(t!=='light'){document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
