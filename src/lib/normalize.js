// Gemeinsame Logik für die Website (Browser) und den Generator (Node).
// Rechnet Preise aus und löst Bild-URLs auf. Hier musst du nichts ändern.

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function resolveImage(config, file) {
  if (!file) return "";
  if (/^(https?:)?\/\//i.test(file) || file.startsWith("data:")) return file;
  const base = (config.images && config.images.base) || "";
  const clean = file.replace(/^\.?\//, "");
  if (!base) return clean;
  return base.endsWith("/") ? base + clean : base + "/" + clean;
}

export function formatMoney(value, currency = "EUR", locale = "de-DE") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
}

export function normalizeProducts(config) {
  return (config.products || [])
    .filter((p) => p && p.enabled !== false)
    .map((p) => {
      const description = Array.isArray(p.description) ? p.description : p.description ? [p.description] : [];
      const bundles = (p.bundles || [])
        .map((b) => {
          const fullPrice = round2(b.qty * p.unitPrice);
          const price =
            typeof b.price === "number" ? round2(b.price) : round2(fullPrice * (1 - (b.discount || 0) / 100));
          const savings = Math.max(0, round2(fullPrice - price));
          return {
            qty: b.qty,
            price,
            fullPrice,
            savings,
            perPiece: round2(price / b.qty),
            discountPct: fullPrice > 0 ? Math.round((savings / fullPrice) * 100) : 0,
            buyUrl: b.buyUrl || p.buyUrl || config.shop.url,
            badge: b.badge || "",
            soldOut: !!b.soldOut,
          };
        })
        .sort((a, b) => a.qty - b.qty);
      const prices = bundles.map((b) => b.price);
      const defaultIndex = Math.max(
        0,
        bundles.findIndex((b) => b.qty === p.defaultQty),
      );
      return {
        id: p.id,
        sku: p.sku || p.id,
        name: p.name,
        label: p.label || "",
        tagline: p.tagline || "",
        description,
        features: p.features || [],
        specs: p.specs || [],
        images: (p.images || []).map((f) => resolveImage(config, f)),
        rawImages: p.images || [],
        buyUrl: p.buyUrl || config.shop.url,
        unitPrice: p.unitPrice,
        bundles,
        minPrice: prices.length ? Math.min(...prices) : 0,
        maxPrice: prices.length ? Math.max(...prices) : 0,
        minPerPiece: bundles.length ? Math.min(...bundles.map((b) => b.perPiece)) : p.unitPrice,
        defaultIndex,
      };
    });
}
