import type { CatalogProduct } from "./types";

/**
 * Contrato único do catálogo. A interface consome CatalogProduct sem depender
 * diretamente do formato da Nuvemshop. O adaptador remoto será conectado
 * quando a loja fornecer store ID e token de API.
 */
export interface CatalogProvider {
  getProducts(): Promise<CatalogProduct[]>;
}

export class NuvemshopNotConfiguredError extends Error {
  constructor() {
    super("A integração com a Nuvemshop ainda não foi configurada.");
    this.name = "NuvemshopNotConfiguredError";
  }
}

export function isNuvemshopConfigured() {
  return Boolean(process.env.NUVEMSHOP_STORE_ID && process.env.NUVEMSHOP_ACCESS_TOKEN);
}
