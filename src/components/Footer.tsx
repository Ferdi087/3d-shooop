import { config, T } from "@/lib/shop";
import { ArrowUpRight, Logo } from "./ui";

export function Footer() {
  const year = new Date().getFullYear();
  const l = config.legal;
  return (
    <footer className="mt-[clamp(5rem,12vw,10rem)] border-t border-line">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-20">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="size-7" />
            <span translate="no" className="text-[1.0625rem] font-semibold tracking-tight">
              {config.shop.name}
            </span>
          </div>
          <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-muted">{T.trademark}</p>
          <a
            href={config.shop.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            {T.toShop}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <nav className="grid grid-cols-2 gap-8 text-sm">
          <ul className="space-y-3">
            <li><a className="text-muted hover:text-ink" href="#produkte">{T.navProducts}</a></li>
            <li><a className="text-muted hover:text-ink" href="#auswahl">{T.navGuide}</a></li>
            <li><a className="text-muted hover:text-ink" href="#faq">{T.navFaq}</a></li>
          </ul>
          <ul className="space-y-3">
            <li><a className="text-muted hover:text-ink" href="#impressum">{T.impressum}</a></li>
            <li><a className="text-muted hover:text-ink" href="#datenschutz">{T.privacy}</a></li>
            <li><a className="text-muted hover:text-ink" href="#top">{T.backToTop}</a></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="wrap grid gap-10 py-10 text-[0.8125rem] leading-relaxed text-muted md:grid-cols-2 md:gap-20">
          <section id="impressum">
            <h2 className="mb-3 font-medium text-ink">{T.impressum}</h2>
            {l.impressum.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </section>
          <section id="datenschutz">
            <h2 className="mb-3 font-medium text-ink">{T.privacy}</h2>
            <div className="space-y-3">
              {l.privacy.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </section>
        </div>
        <div className="wrap pb-10 text-[0.8125rem] text-muted">
          © {year} <span translate="no">{config.shop.name}</span>
        </div>
      </div>
    </footer>
  );
}
