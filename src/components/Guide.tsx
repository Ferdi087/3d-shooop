import { config, products, T } from "@/lib/shop";
import { ArrowDown, SectionHead } from "./ui";

export function Guide() {
  const g = config.guide;
  return (
    <section id="auswahl" className="wrap pt-[clamp(4rem,9vw,7rem)]">
      <SectionHead eyebrow={g.eyebrow} title={g.title} />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {g.items.map((item, i) => {
          const exists = item.productId && products.some((p) => p.id === item.productId);
          return (
            <div key={i} className="flex flex-col rounded-3xl border border-line p-7 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-4 flex-1 text-pretty leading-relaxed text-muted">{item.text}</p>
              {exists && (
                <a
                  href={`#${item.productId}`}
                  className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  {T.details}
                  <ArrowDown />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
