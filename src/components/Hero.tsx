import { config } from "@/lib/shop";
import { ArrowDown, ArrowUpRight, ButtonLink } from "./ui";

export function Hero() {
  const h = config.hero;
  return (
    <section id="top" className="wrap pt-[clamp(3.5rem,11vw,9rem)]">
      <p className="mb-5 text-sm font-medium text-muted">{h.eyebrow}</p>
      <h1 className="max-w-[16ch] text-balance text-[clamp(2.6rem,8.2vw,7rem)] font-semibold leading-[0.96] tracking-[-0.045em]">
        {h.title}
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:mt-8 sm:text-xl">{h.text}</p>
      <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
        <ButtonLink href={h.primaryButton.target}>
          {h.primaryButton.label}
          <ArrowDown />
        </ButtonLink>
        <ButtonLink href={h.secondaryButton.url} variant="outline" external>
          {h.secondaryButton.label}
          <ArrowUpRight />
        </ButtonLink>
      </div>

      <dl className="mt-[clamp(3.5rem,9vw,7rem)] grid grid-cols-1 border-t border-line min-[480px]:grid-cols-2 lg:grid-cols-4">
        {h.facts.map((f, i) => (
          <div
            key={i}
            className="border-b border-line py-5 min-[480px]:pr-6 lg:border-b-0 lg:py-7"
          >
            <dt className="font-medium">{f.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
