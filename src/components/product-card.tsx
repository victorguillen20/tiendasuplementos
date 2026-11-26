"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { goalLabel } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import styles from "./product-card.module.css";

const badgeLabel: Record<string, string> = {
  "mas-vendido": "Más vendido",
  nuevo: "Nuevo",
};

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((state) => state.add);
  const accent = { "--accent": product.label.accent } as CSSProperties;

  return (
    <article className={styles.card} style={accent}>
      <Link
        className={styles.visual}
        href={`/producto/${product.slug}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <img className={styles.photo} src={product.photo} alt="" loading="lazy" />
        {product.badge && <span className={styles.badge}>{badgeLabel[product.badge]}</span>}
      </Link>

      <div className={styles.body}>
        <p className={styles.goal}>{goalLabel[product.goal]}</p>
        <h3 className={styles.name}>
          <Link href={`/producto/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className={styles.meta}>{product.format}</p>

        <div className={styles.row}>
          <span className={`mono ${styles.price}`}>{money(product.price)}</span>
          <button
            type="button"
            className={styles.add}
            onClick={() => add(product.slug)}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
