"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { goalLabel } from "@/lib/products";
import type { Product } from "@/lib/types";
import styles from "./product-detail.module.css";

const badgeLabel: Record<string, string> = {
  "mas-vendido": "Más vendido",
  nuevo: "Nuevo",
};

export function ProductDetail({ product }: { product: Product }) {
  const add = useCart((state) => state.add);
  const open = useCart((state) => state.open);
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState("");

  const decrease = () => setQty((current) => Math.max(1, current - 1));
  const increase = () => setQty((current) => Math.min(99, current + 1));

  const onAdd = () => {
    add(product.slug, qty);
    setStatus(
      `Agregaste ${qty} ${qty === 1 ? "unidad" : "unidades"} de ${product.name} al carrito.`,
    );
  };

  return (
    <section className={styles.panel} aria-labelledby="producto-title">
      <div className={styles.flags}>
        <span className="pill">{goalLabel[product.goal]}</span>
        {product.badge && <span className={styles.badge}>{badgeLabel[product.badge]}</span>}
      </div>

      <h1 id="producto-title" className={styles.name}>
        {product.name}
      </h1>

      <p className={styles.lead}>{product.blurb}</p>

      <div className={styles.priceRow}>
        <span className={`mono ${styles.price}`}>{money(product.price)}</span>
        <span className={styles.format}>{product.format}</span>
      </div>

      <div className={styles.buyRow}>
        <div className={styles.stepper} role="group" aria-label="Cantidad">
          <button
            type="button"
            className={styles.step}
            onClick={decrease}
            disabled={qty <= 1}
            aria-label="Quitar una unidad"
          >
            <span aria-hidden="true">−</span>
          </button>
          <output className={`mono ${styles.qty}`} aria-label="Unidades seleccionadas" aria-live="polite">
            {qty}
          </output>
          <button
            type="button"
            className={styles.step}
            onClick={increase}
            disabled={qty >= 99}
            aria-label="Agregar una unidad"
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>

        <button type="button" className={`btn btnPrimary ${styles.add}`} onClick={onAdd}>
          Agregar al carrito
        </button>

        <button type="button" className={`btn btnGhost ${styles.cart}`} onClick={open}>
          Ver carrito
        </button>
      </div>

      <p className={styles.status} role="status" aria-live="polite">
        {status}
      </p>

      <p className={styles.description}>{product.description}</p>

      <section className={styles.block} aria-labelledby="analisis-title">
        <div className={styles.blockHead}>
          <h2 id="analisis-title" className={styles.blockTitle}>
            Análisis del lote
          </h2>
          <span className={`mono ${styles.batch}`}>{product.label.batch}</span>
        </div>

        <dl className={styles.analysis}>
          {product.analysis.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd className="mono">{item.value}</dd>
            </div>
          ))}
        </dl>

        <p className={styles.blockNote}>
          {product.label.purity}. El certificado del lote incluye metales pesados, microbiológico y
          contenido real por servicio.
        </p>
      </section>

      <section className={styles.block} aria-labelledby="ingredientes-title">
        <h2 id="ingredientes-title" className={styles.blockTitle}>
          Ingredientes
        </h2>
        <ul className={styles.ingredients}>
          {product.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>

      <p className={styles.note}>Contenido de demostración. Precios y certificados ilustrativos.</p>
    </section>
  );
}
