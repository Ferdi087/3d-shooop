import { useState } from "react";
import { config, money, products, T } from "@/lib/shop";
import type { NProduct } from "@/lib/normalize.js";
import { ArrowUpRight, Check, SectionHead } from "./ui";
import { Placeholder } from "./Placeholder";

function Gallery({ product }: { product: NProduct }) {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const imgs = product.images.filter((src) => !failed[src]);
  const current = imgs[Math.min(active, Math.max(imgs.length - 1, 0))];

  return (
    <div className="min-w-0">
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl bg-surface">
        {current ? (
          <img
            key={current}
            src={current}
            alt={product.name}
            decoding="async"
            onError={() => setFailed((f) => ({ ...f, [current]: true }))}
            className="h-full w-full object-contain p-[6%]"
          />
        ) : (
          <Placeholder />
        )}
      </div>
      {imgs.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {imgs.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={src === current}
                className={`relative size-16 overflow-hidden rounded-xl bg-surface ring-1 transition sm:size-20 ${
                  src === current ? "ring-2 ring-ink" : "ring-line hover:ring-ink/40"
                }`}
              >
                <span className="sr-only">{i + 1}</span>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-contain p-1.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function BundlePicker({ product }: { product: NProduct }) {
  const [idx, setIdx] = useState(product.defaultIndex);
  const sel = product.bundles[idx];
  if (!sel) return null;

  return (
    <div>
      <fieldset>
        <legend className="mb-3 text-sm font-medium">{T.selectBundle}</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {product.bundles.map((b, i) => (
            <label
              key={b.qty}
              className={`relative flex cursor-pointer flex-col gap-3 rounded-2xl border bg-bg p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                b.soldOut ? "opacity-50" : ""
              } ${i === idx ? "border-ink shadow-[inset_0_0_0_1px_var(--ink)]" : "border-line hover:border-ink/40"}`}
            >
              <input
                type="radio"
                name={`bundle-${product.id}`}
                className="sr-only"
                checked={i === idx}
                onChange={() => setIdx(i)}
              />
              {b.badge && (
                <span className="absolute -top-2.5 right-3 rounded-full bg-ink px-2.5 py-0.5 text-xs font-medium text-bg">
                  {b.badge}
                </span>
              )}
              <span className="flex items-baseline justify-between gap-2">
                <span className="font-medium">
                  {b.qty} {T.piecesSuffix}
                </span>
                {b.discountPct > 0 && (
                  <span className="text-sm font-medium tabular-nums text-accent">−{b.discountPct} %</span>
                )}
              </span>
              <span>
                <span className="block text-xl font-semibold tabular-nums tracking-tight">{money(b.price)}</span>
                <span className="block text-[0.8125rem] tabular-nums text-muted">
                  {money(b.perPiece)} {T.perPiece}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-5">
        <div>
          <p className="text-sm text-muted">{T.total}</p>
          <p key={`t-${sel.qty}`} className="text-3xl font-semibold tabular-nums tracking-tight">
            {money(sel.price)}
          </p>
        </div>
        {sel.savings > 0 && (
          <p className="text-right text-sm">
            <span className="text-muted">{T.youSave} </span>
            <span key={`s-${sel.qty}`} className="font-medium tabular-nums text-accent">
              {money(sel.savings)}
            </span>
          </p>
        )}
      </div>

      {sel.soldOut ? (
        <p className="mt-5 flex h-14 items-center justify-center rounded-full bg-surface text-[0.9375rem] font-medium text-muted">
          {T.soldOut}
        </p>
      ) : (
        <a
          href={sel.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-[0.9375rem] font-medium text-bg transition-colors duration-200 hover:bg-ink/85"
        >
          {T.buy}
          <ArrowUpRight />
        </a>
      )}
      <p className="mt-3 text-center text-[0.8125rem] leading-relaxed text-muted">{T.buyNote}</p>
    </div>
  );
}

function ProductSection({ product, index }: { product: NProduct; index: number }) {
  return (
    <article
      id={product.id}
      className={`grid items-start gap-10 py-[clamp(3rem,8vw,6rem)] lg:grid-cols-2 lg:gap-[clamp(3rem,6vw,6rem)] ${
        index > 0 ? "border-t border-line" : ""
      }`}
    >
      <div className="lg:sticky lg:top-24">
        <Gallery product={product} />
      </div>

      <div className="min-w-0">
        {product.label && (
          <p className="mb-4 inline-block rounded-full border border-line px-3 py-1 text-[0.8125rem] text-muted">
            {product.label}
          </p>
        )}
        <h3 className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1] tracking-[-0.035em]">
          {product.name}
        </h3>
        {product.tagline && <p className="mt-3 text-lg leading-snug text-muted">{product.tagline}</p>}
        <p className="mt-5 text-sm text-muted">
          {T.from} <span className="font-medium tabular-nums text-ink">{money(product.minPerPiece)}</span> {T.perPiece}
        </p>

        <div className="mt-8">
          <BundlePicker product={product} />
        </div>

        <div className="mt-12 space-y-4 text-[0.9375rem] leading-relaxed text-ink/80">
          {product.description.map((d, i) => (
            <p key={i} className="text-pretty">
              {d}
            </p>
          ))}
        </div>

        {product.features.length > 0 && (
          <div className="mt-10">
            <h4 className="mb-4 text-sm font-medium">{T.features}</h4>
            <ul className="space-y-3">
              {product.features.map((f, i) => (
                <li key={i} className="flex gap-3 text-[0.9375rem] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {product.specs.length > 0 && (
          <div className="mt-10">
            <h4 className="mb-2 text-sm font-medium">{T.details}</h4>
            <dl className="divide-y divide-line border-y border-line text-[0.9375rem]">
              {product.specs.map((s, i) => (
                <div key={i} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3">
                  <dt className="text-muted">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </article>
  );
}

export function Products() {
  const s = config.productsSection;
  return (
    <section id="produkte" className="wrap pt-[clamp(5rem,12vw,10rem)]">
      <SectionHead eyebrow={s.eyebrow} title={s.title} text={s.text} />
      <div className="mt-10 border-t border-line sm:mt-14">
        {products.map((p, i) => (
          <ProductSection key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
