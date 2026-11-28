import { NextResponse } from "next/server";
import type { CatalogProduct } from "@/lib/catalog/types";

export const revalidate = 300;

type Localized = string | Record<string, string> | null | undefined;
type NuvemshopVariant = {
  id: number;
  price?: string | number | null;
  promotional_price?: string | number | null;
  sku?: string | null;
  stock?: number | null;
  stock_management?: boolean;
  values?: Array<Record<string, string>>;
};
type NuvemshopProduct = {
  id: number;
  name: Localized;
  handle: Localized;
  description?: Localized;
  published?: boolean;
  images?: Array<{ src?: string }>;
  variants?: NuvemshopVariant[];
};

function localized(value: Localized): string {
  if (typeof value === "string") return value;
  if (!value) return "";
  return value.pt || value["pt-BR"] || value.es || value.en || Object.values(value)[0] || "";
}

function money(value: string | number | null | undefined): number | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function normalize(product: NuvemshopProduct): CatalogProduct {
  const variants = product.variants || [];
  const firstVariant = variants[0];
  const price = money(firstVariant?.promotional_price) ?? money(firstVariant?.price);
  const compareAtPrice = firstVariant?.promotional_price
    ? money(firstVariant.price)
    : undefined;

  return {
    id: String(product.id),
    name: localized(product.name),
    slug: localized(product.handle),
    description: localized(product.description) || undefined,
    sku: firstVariant?.sku || undefined,
    price,
    compareAtPrice,
    currency: process.env.NUVEMSHOP_CURRENCY || "BRL",
    available: Boolean(product.published) && variants.some((variant) =>
      variant.stock_management === false || (variant.stock ?? 0) > 0
    ),
    images: (product.images || [])
      .filter((image): image is { src: string } => Boolean(image.src))
      .map((image) => ({ src: image.src, alt: localized(product.name) })),
    variants: variants.map((variant) => ({
      id: String(variant.id),
      name: (variant.values || []).map((value) => localized(value)).filter(Boolean).join(" / ") || localized(product.name),
      sku: variant.sku || undefined,
      price: money(variant.promotional_price) ?? money(variant.price),
      available: variant.stock_management === false || (variant.stock ?? 0) > 0,
    })),
    source: "nuvemshop",
  };
}

export async function GET() {
  const storeId = process.env.NUVEMSHOP_STORE_ID;
  const accessToken = process.env.NUVEMSHOP_ACCESS_TOKEN;
  const userAgent = process.env.NUVEMSHOP_USER_AGENT;
  const baseUrl = (process.env.NUVEMSHOP_API_BASE_URL || "https://api.nuvemshop.com.br/v1").replace(/\/$/, "");

  if (!storeId || !accessToken || !userAgent) {
    return NextResponse.json(
      { error: "Catálogo externo ainda não configurado.", configured: false },
      { status: 503 }
    );
  }

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "User-Agent": userAgent,
    "Content-Type": "application/json",
  };

  try {
    const products: NuvemshopProduct[] = [];
    for (let page = 1; page <= 20; page += 1) {
      const response = await fetch(
        `${baseUrl}/${encodeURIComponent(storeId)}/products?published=true&page=${page}&per_page=200`,
        { headers, next: { revalidate: 300 } }
      );

      if (!response.ok) {
        console.error("Nuvemshop catalog request failed:", response.status);
        return NextResponse.json(
          { error: "Não foi possível consultar o catálogo agora.", configured: true },
          { status: 502 }
        );
      }

      const batch = (await response.json()) as NuvemshopProduct[];
      if (!Array.isArray(batch)) {
        return NextResponse.json({ error: "Resposta inesperada do catálogo." }, { status: 502 });
      }
      products.push(...batch);
      if (batch.length < 200) break;
    }

    return NextResponse.json({
      configured: true,
      source: "nuvemshop",
      products: products.filter((product) => product.published).map(normalize),
    });
  } catch (error) {
    console.error("Nuvemshop catalog error:", error);
    return NextResponse.json(
      { error: "Falha de comunicação com o catálogo.", configured: true },
      { status: 502 }
    );
  }
}
