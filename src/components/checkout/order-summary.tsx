"use client";

import { detailLines, totalsFor, useCart } from "@/lib/cart";
import { FREE_SHIPPING_FROM, money } from "@/lib/format";
import type { CartLine } from "@/lib/types";
import styles from "./checkout.module.css";

/** Sticky desktop sidebar: the exact cart the order will be built from. */
export function OrderSummary({ lines }: { lines: CartLine[] }) {
  const open = useCart((state) => state.open);
  const detailed = detailLines(lines);
  const totals = totalsFor(lines);
  const missingForFree = Math.max(0, FREE_SHIPPING_FROM - totals.subtotal);

  return (
    <aside className={styles.summary} aria-labelledby="checkout-summary-title">
      <div className={styles.summaryHead}>
        <h2 id="checkout-summary-title" className={styles.summaryTitle}>
          Tu pedido
        </h2>
        <button type="button" className={styles.summaryEdit} onClick={open}>
          Editar carrito
        </button>
      </div>

      <ul className={styles.summaryList}>
        {detailed.map(({ product, qty, lineTotal }) => (
          <li key={product.slug} className={styles.summaryLine}>
            <span className={styles.summaryName}>{product.name}</span>
            <span className={`mono ${styles.summaryPrice}`}>{money(lineTotal)}</span>
            <p className={styles.summaryMeta}>
              {qty} × {money(product.price)}
            </p>
          </li>
        ))}
      </ul>

      <div className={styles.summaryTotals}>
        <div className={styles.summaryRow}>
          <span>
            Subtotal · <span className="mono">{totals.items}</span>{" "}
            {totals.items === 1 ? "unidad" : "unidades"}
          </span>
          <span className="mono">{money(totals.subtotal)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Envío</span>
          <span className="mono">
            {totals.shipping === 0 ? "Gratis" : money(totals.shipping)}
          </span>
        </div>
        {missingForFree > 0 && (
          <p className={styles.freeNote}>
            Te faltan <span className="mono">{money(missingForFree)}</span> para el envío gratis.
          </p>
        )}
        <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
          <span>Total</span>
          <span className="mono">{money(totals.total)}</span>
        </div>
      </div>

      <p className={styles.summaryFoot}>
        Demostración: el pedido no se cobra ni se despacha. No guardamos datos de tarjeta.
      </p>
    </aside>
  );
}
