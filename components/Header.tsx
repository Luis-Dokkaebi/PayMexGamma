import { NAV_ITEMS } from "@/lib/content";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/85 backdrop-blur dark:border-slate-800 dark:bg-terminal/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#hero" className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_12px_#10B981]" />
          PAY MEX <span className="text-amber">CAPITAL</span>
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
