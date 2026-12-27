import config from "../../shop.config";
import { formatMoney, normalizeProducts } from "./normalize.js";

export { config };
export const T = config.texts;
export const products = normalizeProducts(config);
export const money = (v: number) => formatMoney(v, config.currency);
