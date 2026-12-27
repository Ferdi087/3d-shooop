export interface Bundle {
  qty: number;
  discount?: number;
  price?: number;
  buyUrl?: string;
  badge?: string;
  soldOut?: boolean;
}

export interface ProductConfig {
  id: string;
  enabled?: boolean;
  sku?: string;
  name: string;
  label?: string;
  tagline?: string;
  description: string[] | string;
  features?: string[];
  specs?: { label: string; value: string }[];
  images?: string[];
  unitPrice: number;
  bundles: Bundle[];
  defaultQty?: number;
  buyUrl: string;
}

export interface ShopConfig {
  shop: { name: string; url: string };
  site: {
    url: string;
    language: string;
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  images: { base: string };
  theme: { accent: string };
  currency: string;
  agentRedirect: {
    enabled: boolean;
    redirectSearchEngines: boolean;
    detectAutomation: boolean;
    extraUserAgents: string[];
  };
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    primaryButton: { label: string; target: string };
    secondaryButton: { label: string; url: string };
    facts: { title: string; text: string }[];
  };
  productsSection: { eyebrow: string; title: string; text: string };
  guide: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string; productId?: string }[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  texts: Record<string, string>;
  products: ProductConfig[];
  legal: { impressum: string[]; privacy: string[] };
}

declare const config: ShopConfig;
export default config;
