"use client";

import { useMemo, useState } from "react";
import { goals, products } from "@/lib/products";
import { ProductCard } from "./product-card";
import styles from "./catalog-shelf.module.css";

export function CatalogShelf() {
  const [goal, setGoal] = useState<string>("todos");

  const visible = useMemo(
    () => (goal === "todos" ? products : products.filter((product) => product.goal === goal)),
    [goal],
  );

  return (
    <div className={styles.shelf}>
      <div className={styles.head}>
        <div>
          <h2 className={styles.title} id="catalogo-title">
            Catálogo
          </h2>
          <p className={styles.subtitle}>Seis productos · stock real por lote</p>
        </div>

        <div className={styles.filters} role="group" aria-label="Filtrar por objetivo">
          {goals.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={goal === option.value}
              onClick={() => setGoal(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {visible.length} de {products.length} productos
      </p>

      <div className={styles.grid}>
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className={styles.empty}>
          <p>No hay productos en esta categoría por ahora.</p>
          <button type="button" onClick={() => setGoal("todos")}>
            Ver todos los productos
          </button>
        </div>
      )}
    </div>
  );
}
