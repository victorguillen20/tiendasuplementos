"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { detailLines, totalsFor, useCart } from "@/lib/cart";
import { FREE_SHIPPING_FROM, money } from "@/lib/format";
import styles from "./cart-drawer.module.css";

export function CartDrawer() {
  const lines = useCart((state) => state.lines);
  const isOpen = useCart((state) => state.isOpen);
  const close = useCart((state) => state.close);
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);
  const clear = useCart((state) => state.clear);
  const closeRef = useRef<HTMLButtonElement>(null);

  const detailed = detailLines(lines);
  const totals = totalsFor(lines);
  const missingForFree = Math.max(0, FREE_SHIPPING_FROM - totals.subtotal);

  useEffect(() => {
    if (!isOpen) return;

    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={close}
        >
          <motion.aside
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            onClick={(event) => event.stopPropagation()}
          >
            <header className={styles.head}>
              <div>
                <h2 id="cart-title" className={styles.title}>
                  Tu carrito
                </h2>
                <p className={styles.count}>
                  {totals.items} {totals.items === 1 ? "producto" : "productos"}
                </p>
              </div>
              <button ref={closeRef} type="button" className={styles.close} onClick={close}>
                <span aria-hidden="true">✕</span>
                <span className="sr">Cerrar carrito</span>
              </button>
            </header>

            {detailed.length === 0 ? (
              <div className={styles.empty}>
                <p className={styles.emptyTitle}>El carrito está vacío</p>
                <p className={styles.emptyText}>
                  Empezá por el catálogo: seis productos, todos con la dosis declarada en la etiqueta.
                </p>
                <Link className={`btn btnPrimary ${styles.emptyCta}`} href="/#catalogo" onClick={close}>
                  Ver el catálogo
                </Link>
              </div>
            ) : (
              <>
                <ul className={styles.list}>
                  {detailed.map(({ product, qty, lineTotal }) => (
                    <li key={product.slug} className={styles.line}>
                      <div className={styles.lineMain}>
                        <Link
                          href={`/producto/${product.slug}`}
                          className={styles.lineName}
                          onClick={close}
                        >
                          {product.name}
                        </Link>
                        <p className={styles.lineMeta}>{product.format}</p>
                        <div className={styles.stepper}>
                          <button
                            type="button"
                            onClick={() => setQty(product.slug, qty - 1)}
                            aria-label={`Quitar una unidad de ${product.name}`}
                          >
                            −
                          </button>
                          <span className="mono" aria-live="polite">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.slug, qty + 1)}
                            aria-label={`Agregar una unidad de ${product.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className={styles.lineSide}>
                        <span className={`mono ${styles.linePrice}`}>{money(lineTotal)}</span>
                        <button
                          type="button"
                          className={styles.remove}
                          onClick={() => remove(product.slug)}
                        >
                          Quitar
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className={styles.totals}>
                  <div className={styles.row}>
                    <span>Subtotal</span>
                    <span className="mono">{money(totals.subtotal)}</span>
                  </div>
                  <div className={styles.row}>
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
                  <div className={`${styles.row} ${styles.total}`}>
                    <span>Total</span>
                    <span className="mono">{money(totals.total)}</span>
                  </div>
                </div>

                <div className={styles.actions}>
                  <Link className="btn btnPrimary" href="/checkout" onClick={close}>
                    Ir al checkout
                  </Link>
                  <button type="button" className={styles.clear} onClick={clear}>
                    Vaciar carrito
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
