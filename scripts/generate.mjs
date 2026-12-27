// ============================================================================
//  Generator – liest shop.config.js und erzeugt daraus alles, was Suchmaschinen
//  und KI-Agenten brauchen:
//    public/agent.html     schlanke Seite für Bots/KI-Agenten
//    public/products.json  maschinenlesbare Produktdaten
//    public/llms.txt       Kurzbeschreibung für KI-Modelle
//    public/robots.txt     Crawler-Regeln
//    public/sitemap.xml    (nur wenn site.url gesetzt ist)
//    index.html            Meta-Tags, JSON-LD, vorgerenderter Inhalt, Bot-Weiche
//
//  Aufruf:  node scripts/generate.mjs     (läuft auf GitHub automatisch)
// ============================================================================
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import config from "../shop.config.js";
import { normalizeProducts, formatMoney, resolveImage } from "../src/lib/normalize.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
fs.mkdirSync(pub, { recursive: true });

const siteUrl = (config.site.url || "").replace(/\/+$/, "");
const cur = config.currency || "EUR";
const T = config.texts;
const products = normalizeProducts(config);
const money = (v) => formatMoney(v, cur);
const today = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const abs = (p) => {
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  if (!siteUrl) return "";
  return new URL(p, siteUrl + "/").href;
};

const write = (rel, content) => {
  fs.writeFileSync(path.join(root, rel), content);
  console.log("  ✓", rel);
};

console.log("3d-shooop Generator");
if (!siteUrl) {
  console.log("  ! Hinweis: site.url ist leer – Canonical, Sitemap und Social-Vorschau werden ausgelassen.");
}

// ---------------------------------------------------------------- JSON-LD
const productLd = products.map((p) => {
  const images = p.images.map(abs).filter(Boolean);
  return {
    "@type": "Product",
    "@id": siteUrl ? `${siteUrl}/#${p.id}` : undefined,
    name: p.name,
    description: [p.tagline, ...p.description].filter(Boolean).join(" "),
    sku: p.sku,
    brand: { "@type": "Brand", name: config.shop.name },
    image: images.length ? images : undefined,
    url: siteUrl ? `${siteUrl}/#${p.id}` : p.buyUrl,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: cur,
      lowPrice: p.minPrice,
      highPrice: p.maxPrice,
      offerCount: p.bundles.length,
      availability: "https://schema.org/InStock",
      url: p.buyUrl,
      offers: p.bundles.map((b) => ({
        "@type": "Offer",
        name: `${p.name} – ${b.qty} ${T.piecesSuffix}`,
        price: b.price,
        priceCurrency: cur,
        availability: b.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
        url: b.buyUrl,
        eligibleQuantity: { "@type": "QuantitativeValue", value: b.qty },
      })),
    },
  };
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: config.shop.name,
      url: siteUrl || config.shop.url,
      sameAs: [config.shop.url],
    },
    {
      "@type": "WebSite",
      name: config.shop.name,
      url: siteUrl || config.shop.url,
      inLanguage: config.site.language,
    },
    ...productLd,
    {
      "@type": "FAQPage",
      mainEntity: config.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};
const ldString = JSON.stringify(jsonLd, null, 0).replace(/</g, "\\u003c");

// ---------------------------------------------------------------- Bot-Weiche
const ar = config.agentRedirect || {};
const redirectCfg = {
  e: ar.enabled !== false,
  se: !!ar.redirectSearchEngines,
  auto: !!ar.detectAutomation,
  x: (ar.extraUserAgents || []).map((s) => String(s).toLowerCase()),
};
const redirectScript = `(function(){try{
var C=${JSON.stringify(redirectCfg)};
if(!C.e)return;
if(/[?&]human=1/.test(location.search)){try{sessionStorage.setItem("human","1")}catch(e){}return}
try{if(sessionStorage.getItem("human")==="1")return}catch(e){}
var ua=navigator.userAgent||"",l=ua.toLowerCase();
var SE=/googlebot|bingbot|bingpreview|duckduckbot|yandex|baiduspider|slurp|sogou|qwantify|seznambot|applebot\\/|ecosia/i;
var AI=/gptbot|chatgpt|oai-searchbot|claudebot|claude-web|claude-user|claude-searchbot|anthropic|perplexity|google-extended|googleother|google-cloudvertexbot|gemini|ccbot|bytespider|amazonbot|applebot-extended|cohere|meta-external|facebookbot|mistralai|duckassistbot|youbot|diffbot|imagesift|timpi|omgili|petalbot|ai2bot|phindbot|firecrawl|crawl4ai|jina|curl\\/|wget|python-requests|python-urllib|aiohttp|httpx|scrapy|go-http-client|node-fetch|axios|okhttp|libwww|java\\/|apache-httpclient|httrack|spider|crawler|scraper|bot\\b/i;
var isSE=SE.test(ua);
if(isSE&&!C.se)return;
var hit=isSE||AI.test(ua);
if(!hit){for(var i=0;i<C.x.length;i++){if(C.x[i]&&l.indexOf(C.x[i])>-1){hit=true;break}}}
if(!hit&&C.auto&&(navigator.webdriver===true||/headlesschrome/i.test(ua)))hit=true;
if(hit)location.replace("agent.html");
}catch(e){}})();`;

// ---------------------------------------------------------------- <head>-Block
const ogImageSrc = config.site.ogImage ? resolveImage(config, config.site.ogImage) : products[0]?.images[0] || "";
const ogImage = abs(ogImageSrc);
const canonical = siteUrl ? `${siteUrl}/` : "";

const headBlock = `<!-- GENERATED:HEAD:START (nicht von Hand ändern – wird von scripts/generate.mjs erzeugt) -->
    <title>${esc(config.site.title)}</title>
    <meta name="description" content="${esc(config.site.description)}" />
    <meta name="keywords" content="${esc((config.site.keywords || []).join(", "))}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="theme-color" content="#fafaf9" />
    ${canonical ? `<link rel="canonical" href="${esc(canonical)}" />` : ""}
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
    <link rel="alternate" type="text/html" href="agent.html" title="Agent-/Bot-Version" />
    <link rel="alternate" type="application/json" href="products.json" title="Produktdaten (JSON)" />
    <link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(config.shop.name)}" />
    <meta property="og:title" content="${esc(config.site.title)}" />
    <meta property="og:description" content="${esc(config.site.description)}" />
    <meta property="og:locale" content="${esc(config.site.language === "de" ? "de_DE" : config.site.language)}" />
    ${canonical ? `<meta property="og:url" content="${esc(canonical)}" />` : ""}
    ${ogImage ? `<meta property="og:image" content="${esc(ogImage)}" />` : ""}
    <meta name="twitter:card" content="${ogImage ? "summary_large_image" : "summary"}" />
    <meta name="twitter:title" content="${esc(config.site.title)}" />
    <meta name="twitter:description" content="${esc(config.site.description)}" />
    ${ogImage ? `<meta name="twitter:image" content="${esc(ogImage)}" />` : ""}
    <script type="application/ld+json">${ldString}</script>
    <script>${redirectScript}</script>
    <style>
      html{background:#fafaf9;color:#0a0a0a}
      body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
      .pre{max-width:46rem;margin:0 auto;padding:2rem 1.25rem;line-height:1.6}
      .pre a{color:inherit}
    </style>
    <!-- GENERATED:HEAD:END -->`;

// ---------------------------------------------------------------- vorgerenderter Body
const bundleLine = (b) =>
  `${b.qty} ${T.piecesSuffix}: ${money(b.price)} (${money(b.perPiece)} ${T.perPiece}${b.discountPct ? `, −${b.discountPct} %` : ""})`;

const bodyBlock = `<!-- GENERATED:BODY:START -->
      <div class="pre">
        <p><strong translate="no">${esc(config.shop.name)}</strong></p>
        <h1>${esc(config.hero.title)}</h1>
        <p>${esc(config.hero.text)}</p>
        <h2>${esc(config.productsSection.title)}</h2>
        ${products
          .map(
            (p) => `<section id="${esc(p.id)}">
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.tagline)}</p>
          ${p.description.map((d) => `<p>${esc(d)}</p>`).join("")}
          <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          <ul>${p.bundles.map((b) => `<li>${esc(bundleLine(b))}</li>`).join("")}</ul>
          <p><a href="${esc(p.buyUrl)}" rel="noopener">${esc(T.buy)}</a></p>
        </section>`,
          )
          .join("\n        ")}
        <h2>${esc(config.faq.title)}</h2>
        ${config.faq.items.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
        <p><a href="${esc(config.shop.url)}" rel="noopener">${esc(T.toShop)}</a></p>
        <p><small>${esc(T.trademark)}</small></p>
      </div>
      <!-- GENERATED:BODY:END -->`;

// ---------------------------------------------------------------- index.html patchen
const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const swap = (src, name, block) => {
  const re = new RegExp(`<!-- GENERATED:${name}:START[\\s\\S]*?GENERATED:${name}:END -->`);
  if (!re.test(src)) throw new Error(`Marker GENERATED:${name} fehlt in index.html`);
  return src.replace(re, () => block);
};
html = swap(html, "HEAD", headBlock);
html = swap(html, "BODY", bodyBlock);
html = html.replace(/<html lang="[^"]*"/, `<html lang="${esc(config.site.language)}"`);
fs.writeFileSync(indexPath, html);
console.log("  ✓ index.html");

// ---------------------------------------------------------------- agent.html
const agentHtml = `<!doctype html>
<html lang="${esc(config.site.language)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(config.shop.name)} – Produkte &amp; Preise (maschinenlesbar)</title>
<meta name="description" content="${esc(config.site.description)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ""}
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="alternate" type="application/json" href="products.json">
<link rel="alternate" type="text/plain" href="llms.txt">
<script type="application/ld+json">${ldString}</script>
<style>
body{font:16px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;max-width:48rem;margin:0 auto;padding:1.5rem 1rem 4rem;color:#111;background:#fff}
h1{font-size:1.6rem;margin:.2rem 0 .5rem}h2{margin-top:2.2rem;border-top:1px solid #ddd;padding-top:1.2rem}
table{border-collapse:collapse;width:100%;margin:.5rem 0 1rem}th,td{text-align:left;padding:.35rem .6rem;border-bottom:1px solid #eee}
a{color:#0b57d0}small{color:#555}
</style>
</head>
<body>
<header>
<p><a href="index.html?human=1">Normale Website anzeigen</a></p>
<h1><span translate="no">${esc(config.shop.name)}</span></h1>
<p>${esc(config.site.description)}</p>
<p>Shop: <a href="${esc(config.shop.url)}">${esc(config.shop.url)}</a> · Daten: <a href="products.json">products.json</a> · <a href="llms.txt">llms.txt</a></p>
</header>
<main>
${products
  .map(
    (p) => `<article id="${esc(p.id)}">
<h2>${esc(p.name)}</h2>
<p><strong>${esc(p.tagline)}</strong></p>
${p.description.map((d) => `<p>${esc(d)}</p>`).join("\n")}
${p.features.length ? `<ul>\n${p.features.map((f) => `<li>${esc(f)}</li>`).join("\n")}\n</ul>` : ""}
${p.specs.length ? `<dl>\n${p.specs.map((s) => `<dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd>`).join("\n")}\n</dl>` : ""}
<table>
<thead><tr><th>${esc(T.piecesSuffix)}</th><th>${esc(T.total)}</th><th>${esc(T.perPiece)}</th><th>Rabatt</th><th>Link</th></tr></thead>
<tbody>
${p.bundles
  .map(
    (b) =>
      `<tr><td>${b.qty}</td><td>${esc(money(b.price))}</td><td>${esc(money(b.perPiece))}</td><td>${b.discountPct ? "−" + b.discountPct + " %" : "–"}</td><td><a href="${esc(b.buyUrl)}">${esc(T.buy)}</a></td></tr>`,
  )
  .join("\n")}
</tbody>
</table>
</article>`,
  )
  .join("\n")}
<h2>${esc(config.faq.title)}</h2>
${config.faq.items.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join("\n")}
<h2>${esc(T.impressum)}</h2>
<p>${config.legal.impressum.map(esc).join("<br>\n")}</p>
</main>
<footer><p><small>${esc(T.trademark)}</small></p></footer>
</body>
</html>
`;
write("public/agent.html", agentHtml);

// ---------------------------------------------------------------- products.json
write(
  "public/products.json",
  JSON.stringify(
    {
      shop: { name: config.shop.name, url: config.shop.url, website: siteUrl || null },
      currency: cur,
      language: config.site.language,
      updated: today,
      note: "Kauf erfolgt über eBay (buyUrl). Preise sind Gesamtpreise pro Bundle, ohne Versand.",
      products: products.map((p) => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        tagline: p.tagline,
        description: p.description.join(" "),
        features: p.features,
        specs: Object.fromEntries(p.specs.map((s) => [s.label, s.value])),
        images: p.images.map(abs).filter(Boolean),
        buyUrl: p.buyUrl,
        unitPrice: p.unitPrice,
        bundles: p.bundles.map((b) => ({
          quantity: b.qty,
          price: b.price,
          pricePerPiece: b.perPiece,
          discountPercent: b.discountPct,
          available: !b.soldOut,
          buyUrl: b.buyUrl,
        })),
      })),
      faq: config.faq.items,
    },
    null,
    2,
  ) + "\n",
);

// ---------------------------------------------------------------- llms.txt
const llms = `# ${config.shop.name}

> ${config.site.description}

Verkauf über eBay: ${config.shop.url}
${siteUrl ? `Website: ${siteUrl}/\n` : ""}Sprache: ${config.site.language} · Währung: ${cur}
Maschinenlesbar: products.json · Schlanke HTML-Version: agent.html

## Produkte
${products
  .map(
    (p) => `
### ${p.name}
${p.tagline}
${p.description.join(" ")}
${p.features.map((f) => `- ${f}`).join("\n")}

Bundles (Preis gesamt):
${p.bundles.map((b) => `- ${b.qty} ${T.piecesSuffix}: ${money(b.price)} (${money(b.perPiece)} ${T.perPiece}${b.discountPct ? `, −${b.discountPct} %` : ""}) → ${b.buyUrl}`).join("\n")}`,
  )
  .join("\n")}

## FAQ
${config.faq.items.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Hinweis
${T.trademark}
`;
write("public/llms.txt", llms);

// ---------------------------------------------------------------- robots.txt & sitemap
const aiBots = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "DuckAssistBot",
];
write(
  "public/robots.txt",
  `User-agent: *\nAllow: /\n\n${aiBots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ""}`,
);

const sitemapPath = path.join(pub, "sitemap.xml");
if (siteUrl) {
  write(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${esc(siteUrl)}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
  );
} else if (fs.existsSync(sitemapPath)) {
  fs.unlinkSync(sitemapPath);
}

// .nojekyll: GitHub Pages soll die Dateien unverändert ausliefern
fs.writeFileSync(path.join(pub, ".nojekyll"), "");
console.log("Fertig.");
