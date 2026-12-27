import { config, T } from "@/lib/shop";
import { ArrowUpRight, Logo } from "./ui";

export function Header() {
  const link = "text-sm text-muted transition-colors hover:text-ink";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-ink">
          <Logo className="size-7" />
          <span translate="no" className="text-[1.0625rem] font-semibold tracking-tight">
            {config.shop.name}
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#produkte" className={link}>{T.navProducts}</a>
          <a href="#auswahl" className={link}>{T.navGuide}</a>
          <a href="#faq" className={link}>{T.navFaq}</a>
        </nav>
        <a
          href={config.shop.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/20 px-4 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-bg"
        >
          {config.hero.secondaryButton.label}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </header>
  );
}
