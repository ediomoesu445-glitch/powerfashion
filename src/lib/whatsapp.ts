import { naira } from "./format";
import type { CartItem, Product } from "./types";

/** Build a wa.me deep link with a pre-filled message. */
export function waLink(message: string, whatsapp: string): string {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
}

/** "Order this single product" message. */
export function waOrder(
  product: Product,
  whatsapp: string,
  size?: string,
): string {
  const lines = [
    `Hello PowerFashionEmpire, I'd like to order:`,
    "",
    `• ${product.name}${size ? ` (Size: ${size})` : ""}`,
    `  ${naira(product.price)}`,
    "",
    "Is this available?",
  ];
  return waLink(lines.join("\n"), whatsapp);
}

const CAT_LABELS: Record<string, string> = {
  "ready-to-wear": "Ready-to-Wear",
  accessories: "Accessories",
  fabrics: "Fabrics",
  bespoke: "Bespoke Atelier",
};

/** "I like these looks from the catalogue" message. */
export function waCatalogue(
  items: { title: string | null; category: string }[],
  whatsapp: string,
): string {
  const lines = [
    "Hello PowerFashionEmpire! I'm interested in ordering based on these looks from your catalogue:",
    "",
    ...items.map(
      (m) =>
        `• ${m.title || CAT_LABELS[m.category] || m.category} (${CAT_LABELS[m.category] || m.category})`,
    ),
    "",
    "Please let me know how to proceed — I'd like to order or book a consultation.",
  ];
  return waLink(lines.join("\n"), whatsapp);
}

/** "Check out my whole cart" message. */
export function waCart(
  items: CartItem[],
  total: number,
  whatsapp: string,
): string {
  const head = [`Hello PowerFashionEmpire, I'd like to place this order:`, ""];
  const body = items.map(
    (i) =>
      `• ${i.product.name}${i.size ? ` (${i.size})` : ""} ×${i.quantity} — ${naira(
        i.product.price * i.quantity,
      )}`,
  );
  const tail = [
    "",
    `Total: ${naira(total)}`,
    "",
    "Please confirm availability and delivery.",
  ];
  return waLink([...head, ...body, ...tail].join("\n"), whatsapp);
}
