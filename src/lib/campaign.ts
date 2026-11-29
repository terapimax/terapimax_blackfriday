import heroImg from "@/assets/hero-massager.webp";
import kitImg from "@/assets/upsell-cushion.webp";

/* ------------------------------------------------------------------
 * Configuração central da campanha de Black Friday.
 * Para estender a promoção, trocar preços ou o WhatsApp, altere só aqui.
 * ------------------------------------------------------------------ */

/** WhatsApp que recebe os pedidos e as dúvidas (somente números, com DDI). */
export const WHATSAPP_NUMBER = "551151945987";
export const WHATSAPP_DISPLAY = "(11) 5194-5987";
export const PHONE_TEL = "+551151945987";
export const PHONE_DISPLAY = "(11) 5194-5987";

/** Fim da Black Friday — horário de Brasília (-03:00). */
export const BLACK_FRIDAY_ENDS_AT = new Date("2026-11-30T23:59:59-03:00").getTime();
/** Texto exibido junto aos contadores. Mantenha em sincronia com a data acima. */
export const BLACK_FRIDAY_ENDS_LABEL = "30/11 às 23h59";

export type OfferId = "massageador" | "kit";

export interface Offer {
  id: OfferId;
  /** Nome completo — vai na mensagem do WhatsApp. */
  name: string;
  /** Nome curto para títulos de card. */
  title: string;
  tagline: string;
  badge: string;
  image: string;
  imageAlt: string;
  installments: number;
  installmentValue: number;
  pix: number;
  features: string[];
  featured?: boolean;
  /** Destaque extra exibido no card (ex.: ancoragem do kit). */
  note?: string;
  /** Selo no canto da foto. Sem ele, o card mostra o % de desconto no Pix (se for ≥ 10%). */
  imageBadge?: string;
}

export const OFFERS: Record<OfferId, Offer> = {
  massageador: {
    id: "massageador",
    name: "Massageador de Pés Terapimax",
    title: "Massageador de Pés",
    tagline: "Reflexologia podal todos os dias, no conforto da sua casa.",
    badge: "Black Friday",
    image: heroImg,
    imageAlt: "Massageador de pés Terapimax branco com controle remoto",
    installments: 10,
    installmentValue: 137,
    pix: 1180,
    features: [
      "Reflexologia podal na planta dos pés",
      "Massagem nas panturrilhas (deitado na cama ou no chão)",
      "Calor relaxante que solta a musculatura",
      "3 modos + intensidade ajustável e controle remoto",
      "Bivolt · 12 meses de garantia",
    ],
  },
  kit: {
    id: "kit",
    name: "Kit Alívio Completo Terapimax (Massageador de Pés + Almofada Massageadora)",
    title: "Kit Alívio Completo",
    tagline: "Pés, pernas, lombar, coluna e pescoço. Alívio dos pés à cervical.",
    badge: "Melhor escolha",
    image: kitImg,
    imageAlt: "Kit Terapimax: massageador de pés e almofada massageadora com aquecimento",
    installments: 10,
    installmentValue: 165,
    pix: 1560,
    features: [
      "Tudo do Massageador de Pés Terapimax",
      "+ Almofada Massageadora que esquenta de verdade",
      "Luz infravermelha que ajuda a ativar a circulação",
      "Alívio para lombar, coluna e cervical",
      "Use no sofá, na cama ou na cadeira do escritório",
    ],
    featured: true,
    imageBadge: "+ Almofada com calor",
  },
};

/** Quanto o kit custa a mais por parcela — a "ancoragem" da almofada. */
export const KIT_EXTRA_PER_MONTH =
  OFFERS.kit.installmentValue - OFFERS.massageador.installmentValue;
OFFERS.kit.note = `A almofada sai por só + ${formatBRL(KIT_EXTRA_PER_MONTH)} por mês`;

export const OFFER_LIST: Offer[] = [OFFERS.massageador, OFFERS.kit];

/* ---------------- helpers de preço ---------------- */

/** "1180" -> "1.180" (sem depender de Intl, evita divergência servidor x navegador). */
export function groupThousands(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatBRL(n: number): string {
  return `R$ ${groupThousands(n)}`;
}

/** 3.2329 -> "3,24" (arredonda para cima, nunca promete menos do que é). */
export function formatCents(n: number): string {
  const cents = Math.ceil(n * 100);
  const reais = Math.floor(cents / 100);
  return `${groupThousands(reais)},${String(cents % 100).padStart(2, "0")}`;
}

export function installmentTotal(offer: Offer): number {
  return offer.installments * offer.installmentValue;
}

export function pixSavings(offer: Offer): number {
  return installmentTotal(offer) - offer.pix;
}

export function pixDiscountPercent(offer: Offer): number {
  // arredonda para baixo: o selo nunca promete mais desconto do que o real
  return Math.floor((pixSavings(offer) / installmentTotal(offer)) * 100);
}

/** Maior desconto no Pix entre as ofertas (usado no selo "até X% off"). */
export const MAX_PIX_DISCOUNT = Math.max(...OFFER_LIST.map(pixDiscountPercent));

/* ---------------- WhatsApp ---------------- */

export function whatsappUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const GENERAL_WHATSAPP_URL = whatsappUrl(
  "Olá! Vim pela página da Black Friday Terapimax e gostaria de tirar uma dúvida.",
);

export function orderWhatsappUrl(offer: Offer): string {
  return whatsappUrl(
    `Olá! Vim pela página da Black Friday Terapimax e quero garantir o ${offer.name} no preço de Black Friday: ` +
      `${offer.installments}x de ${formatBRL(offer.installmentValue)} sem juros ou ${formatBRL(offer.pix)} no Pix. ` +
      `Como faço para finalizar?`,
  );
}

/* ---------------- rastreamento (Meta Pixel / Google) ---------------- */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispara "Contact" no Pixel da Meta e "generate_lead" no Google, se estiverem instalados.
 * Sem pixel instalado, não faz nada — nunca bloqueia o clique.
 */
export function trackWhatsAppClick(label: string, value?: number) {
  try {
    window.fbq?.("track", "Contact", { content_name: label, value, currency: "BRL" });
    window.gtag?.("event", "generate_lead", { item_name: label, value, currency: "BRL" });
  } catch {
    /* rastreamento nunca deve impedir a compra */
  }
}
