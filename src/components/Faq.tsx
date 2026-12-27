import { config } from "@/lib/shop";
import { SectionHead } from "./ui";

export function Faq() {
  const f = config.faq;
  return (
    <section id="faq" className="wrap pt-[clamp(5rem,12vw,10rem)]">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <SectionHead eyebrow={f.eyebrow} title={f.title} />
        <div className="border-t border-line">
          {f.items.map((item, i) => (
            <details key={i} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium">
                <span>{item.q}</span>
                <svg
                  className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-pretty leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
