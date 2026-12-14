import { NAV_ITEMS } from "@/lib/content";
import { BrandWordmark } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/85 backdrop-blur dark:border-slate-800 dark:bg-terminal/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#hero" aria-label="Pay Mex Capital — inicio" className="flex items-center gap-3">
          <BrandWordmark className="h-5 w-auto sm:h-6" />
          <span className="hidden border-l border-slate-300 pl-3 font-mono text-xs font-bold tracking-widest text-amber sm:inline dark:border-slate-700">
            CAPITAL
          </span>
        </a>
        <nav aria-label="Secciones" className="hidden items-center gap-6 text-sm text-slate-600 md:flex dark:text-slate-400">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-emerald">
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
