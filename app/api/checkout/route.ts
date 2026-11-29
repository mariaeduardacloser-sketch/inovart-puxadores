import { NextResponse } from "next/server";

type CheckoutItem = {
  productId: string;
  quantity: number;
};

// IDs serão preenchidos quando os quatro itens forem vinculados às variantes da loja.
const nuvemshopVariants: Record<string, { productId?: number; variantId?: number }> = {
  sophia: {},
  colonial: {},
  bertolini: {},
  "flor-de-lis": {},
};

export async function POST(request: Request) {
  const storeId = process.env.NUVEMSHOP_STORE_ID;
  if (!storeId) {
    return NextResponse.json(
      { error: "A conexão com a Nuvemshop ainda não foi configurada." },
      { status: 503 }
    );
  }

  let body: { items?: CheckoutItem[] };
  try {
    body = (await request.json()) as { items?: CheckoutItem[] };
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length) {
    return NextResponse.json({ error: "Adicione ao menos um produto à sacola." }, { status: 400 });
  }

  const mapped = items.map((item) => ({
    ...item,
    variant: nuvemshopVariants[item.productId],
  }));

  if (
    mapped.some(
      (item) =>
        !item.variant?.productId ||
        !item.variant?.variantId ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
    )
  ) {
    return NextResponse.json(
      { error: "O carrinho está pronto. Falta vincular os códigos de produto e variante da Nuvemshop." },
      { status: 409 }
    );
  }

  const base = `https://storefront-api.tiendanube.com/2026-11/stores/${encodeURIComponent(storeId)}`;
  try {
    const cartResponse = await fetch(`${base}/carts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!cartResponse.ok) {
      console.error("Nuvemshop cart creation failed:", cartResponse.status);
      return NextResponse.json({ error: "A Nuvemshop não conseguiu criar o carrinho." }, { status: 502 });
    }

    const cartPayload = (await cartResponse.json()) as { cart?: { id?: string } };
    const cartId = cartPayload.cart?.id;
    if (!cartId) {
      return NextResponse.json({ error: "A Nuvemshop não retornou um identificador de carrinho." }, { status: 502 });
    }

    for (const item of mapped) {
      const lineResponse = await fetch(`${base}/carts/${encodeURIComponent(cartId)}/line-items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_id: item.variant?.productId,
          variant_id: item.variant?.variantId,
          quantity: item.quantity,
        }),
        cache: "no-store",
      });
      if (!lineResponse.ok) {
        console.error("Nuvemshop line item failed:", lineResponse.status);
        return NextResponse.json({ error: "Não foi possível adicionar todos os itens ao carrinho da Nuvemshop." }, { status: 502 });
      }
    }

    const checkoutResponse = await fetch(`${base}/carts/${encodeURIComponent(cartId)}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!checkoutResponse.ok) {
      console.error("Nuvemshop checkout creation failed:", checkoutResponse.status);
      return NextResponse.json({ error: "A Nuvemshop não conseguiu iniciar o checkout." }, { status: 502 });
    }

    const checkout = (await checkoutResponse.json()) as { checkout_url?: string };
    if (!checkout.checkout_url) {
      return NextResponse.json({ error: "A Nuvemshop não retornou o endereço do checkout." }, { status: 502 });
    }
    return NextResponse.json({ checkout_url: checkout.checkout_url });
  } catch (error) {
    console.error("Nuvemshop checkout error:", error);
    return NextResponse.json({ error: "Falha ao comunicar com a Nuvemshop." }, { status: 502 });
  }
}
