"use client";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { FruitArt } from "./fruit-art";

/**
 * The fruit's photo. If there is no photo, or the file named in the sheet
 * isn't in the project (wrong name, not uploaded yet), the fruit drawing is
 * shown instead of a broken image.
 */
export function ProductPhoto({
  product,
  sizes,
  quality,
  alt = "",
  imgClassName,
  wrapClassName,
  artClassName,
}: {
  product: Product;
  sizes: string;
  quality?: number;
  alt?: string;
  imgClassName: string;
  wrapClassName: string;
  artClassName: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (!product.image || failedSrc === product.image) {
    return (
      <div className={wrapClassName}>
        <FruitArt kind={product.fruit} className={artClassName} />
      </div>
    );
  }
  return (
    <Image
      src={product.image}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      className={imgClassName}
      onError={() => setFailedSrc(product.image)}
    />
  );
}
