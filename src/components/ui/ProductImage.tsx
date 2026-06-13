import Image from "next/image";
import { Artwork } from "./Artwork";
import { PFWatermark } from "./LogoMark";
import type { Product } from "@/lib/types";

interface ProductImageProps {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a real photo when `product.image` is set, otherwise falls back to
 * generated editorial Artwork. Lets the client drop in real photography later
 * by simply populating the `image` field in the catalogue.
 */
export function ProductImage({
  product,
  className,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority,
}: ProductImageProps) {
  if (product.image) {
    return (
      <>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${className ?? ""}`}
        />
        <PFWatermark />
      </>
    );
  }
  return (
    <Artwork
      variant={product.category}
      seed={product.slug}
      showLabel={false}
      className={`h-full w-full ${className ?? ""}`}
    />
  );
}
