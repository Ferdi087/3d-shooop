import type { ShopConfig } from "../../shop.config";

export interface NBundle {
  qty: number;
  price: number;
  fullPrice: number;
  savings: number;
  perPiece: number;
  discountPct: number;
  buyUrl: string;
  badge: string;
  soldOut: boolean;
}

export interface NProduct {
  id: string;
  sku: string;
  name: string;
  label: string;
  tagline: string;
  description: string[];
  features: string[];
  specs: { label: string; value: string }[];
  images: string[];
  rawImages: string[];
  buyUrl: string;
  unitPrice: number;
  bundles: NBundle[];
  minPrice: number;
  maxPrice: number;
  minPerPiece: number;
  defaultIndex: number;
}

export function resolveImage(config: ShopConfig, file: string): string;
export function formatMoney(value: number, currency?: string, locale?: string): string;
export function normalizeProducts(config: ShopConfig): NProduct[];
