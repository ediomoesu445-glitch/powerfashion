export type Category = "ready-to-wear" | "fabrics" | "accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: Category;
  categoryLabel: string;
  /** Optional merchandising badge, e.g. "New", "Bestseller". */
  tag?: string;
  /** Optional real photo. Falls back to generated Artwork when omitted. */
  image?: string;
  description: string;
  details: string[];
  sizes?: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}
