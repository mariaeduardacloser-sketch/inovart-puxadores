/**
 * Contratos neutros do motor de comércio.
 * Não implementam chamadas externas nem devem receber segredos no frontend.
 * Adaptadores concretos serão server-only e testados contra sandboxes oficiais.
 */

export type CurrencyCode = "BRL";
export type OrderStatus =
  | "draft"
  | "awaiting_payment"
  | "payment_failed"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded"
  | "partially_refunded"
  | "on_hold";

export type CommerceMoney = {
  amountInCents: number;
  currency: CurrencyCode;
};

export type CommerceTenant = {
  id: string;
  slug: string;
  displayName: string;
};

export type CommerceAddress = {
  recipientName: string;
  postalCode: string;
  street: string;
  number: string;
  complement?: string;
  district: string;
  city: string;
  state: string;
  country: "BR";
};

export type CheckoutLineInput = {
  variantId: string;
  quantity: number;
};

export type ShippingQuote = {
  provider: "frenet";
  serviceCode: string;
  serviceName: string;
  amount: CommerceMoney;
  estimatedBusinessDays?: number;
  quoteReference?: string;
};

export type PaymentIntentInput = {
  tenantId: string;
  orderId: string;
  amount: CommerceMoney;
  idempotencyKey: string;
  customer: {
    name: string;
    email: string;
    document?: string;
  };
  // Dados de cartão não fazem parte deste contrato.
  // Usar token/checkout seguro emitido pelo provedor.
  paymentMethodToken?: string;
};

export type PaymentIntentResult = {
  provider: "pagarme";
  providerTransactionId: string;
  status: "pending" | "authorized" | "paid" | "failed";
  clientAction?: {
    type: "redirect" | "sdk";
    value: string;
  };
};

export type CommerceOrderSummary = {
  id: string;
  tenantId: string;
  status: OrderStatus;
  subtotal: CommerceMoney;
  shipping: CommerceMoney;
  total: CommerceMoney;
  createdAt: string;
};

export interface ShippingProvider {
  quote(input: {
    tenantId: string;
    postalCode: string;
    lines: CheckoutLineInput[];
  }): Promise<ShippingQuote[]>;
}

export interface PaymentProvider {
  createIntent(input: PaymentIntentInput): Promise<PaymentIntentResult>;
}

/**
 * Regras obrigatórias para qualquer adaptador:
 * - executar apenas no servidor;
 * - resolver tenant e credenciais de fonte confiável;
 * - validar e recalcular preços/estoque no servidor;
 * - aplicar idempotência e timeout;
 * - nunca registrar dados de cartão ou segredos;
 * - verificar autenticidade de webhooks antes de processar eventos.
 */
