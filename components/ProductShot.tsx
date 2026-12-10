import Image from "next/image";
import { byId, productImage, type ProductId } from "@/lib/catalog";
import styles from "./ProductShot.module.css";

/**
 * A square packshot on a white background, multiplied onto whatever tint sits
 * behind it so the white disappears and the bottle sits on the card colour.
 */
export function ProductShot({
  id,
  sizes,
  className,
  preload,
  decorative,
}: {
  id: ProductId;
  sizes: string;
  className?: string;
  /** Start loading in <head>; use only for the one image likely to be the LCP. */
  preload?: boolean;
  decorative?: boolean;
}) {
  const p = byId(id);
  return (
    <span className={className ? `${styles.shot} ${className}` : styles.shot}>
      <Image
        src={productImage(id)}
        alt={decorative ? "" : `${p.brand} ${p.name}, ${p.size}`}
        fill
        sizes={sizes}
        preload={preload}
        className={styles.img}
      />
    </span>
  );
}
