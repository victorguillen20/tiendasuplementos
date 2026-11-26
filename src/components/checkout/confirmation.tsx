"use client";

import Link from "next/link";
import type { Order } from "@/lib/types";
import { money } from "@/lib/format";
import styles from "./checkout.module.css";

const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeStyle: "short",
});

export function Confirmation({ order }: { order: Order }) {
  const { customer, address, payment } = order;
  const placedAt = dateFormat.format(new Date(order.createdAt));

  return (
    <div className={`wrap ${styles.confirm}`}>
      <header className={styles.confirmHead}>
        <p className={styles.confirmMark}>
          <span aria-hidden="true">✓</span> Pedido confirmado
        </p>
        <h1 className={styles.confirmTitle}>Listo, {customer.firstName}.</h1>
        <p className={styles.confirmText}>
          Registramos el pedido <span className="mono">{order.id}</span> el {placedAt}. Te
          escribimos a <span className="mono">{customer.email}</span> cuando salga el despacho.
        </p>
      </header>

      <div className={styles.confirmGrid}>
        <div className={styles.blockStack}>
          <section className={styles.block} aria-labelledby="confirm-items">
            <h2 id="confirm-items" className={styles.blockTitle}>
              Productos
            </h2>
            <ul className={styles.items}>
              {order.items.map((item) => (
                <li key={item.slug} className={styles.item}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={`mono ${styles.itemPrice}`}>{money(item.price * item.qty)}</span>
                  <p className={styles.itemMeta}>
                    {item.qty} × {money(item.price)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.block} aria-labelledby="confirm-address">
            <h2 id="confirm-address" className={styles.blockTitle}>
              Envío
            </h2>
            <dl className={styles.rows}>
              <div>
                <dt>Recibe</dt>
                <dd>
                  {customer.firstName} {customer.lastName}
                </dd>
              </div>
              <div>
                <dt>Dirección</dt>
                <dd>
                  {address.line1}
                  {address.line2 ? `, ${address.line2}` : ""}
                </dd>
              </div>
              <div>
                <dt>Ciudad</dt>
                <dd>
                  {address.city}, {address.region} · <span className="mono">{address.postalCode}</span>
                </dd>
              </div>
              <div>
                <dt>Contacto</dt>
                <dd>
                  <span className="mono">{customer.phone}</span> ·{" "}
                  <span className="mono">{customer.email}</span>
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <aside className={`${styles.block} ${styles.confirmSide}`} aria-labelledby="confirm-summary">
          <h2 id="confirm-summary" className={styles.blockTitle}>
            Resumen
          </h2>
          <p className={styles.orderCode}>{order.id}</p>

          <div className={styles.summaryTotals}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span className="mono">{money(order.subtotal)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Envío</span>
              <span className="mono">
                {order.shipping === 0 ? "Gratis" : money(order.shipping)}
              </span>
            </div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span>Total</span>
              <span className="mono">{money(order.total)}</span>
            </div>
          </div>

          <p className={styles.brandRow}>
            <span className="pill">{payment.brand}</span>
            <span className="mono">···· {payment.last4}</span>
          </p>
          <p className={styles.summaryFoot}>
            Simulación: no se cobró nada a esta tarjeta y no se guardó su número. El pedido existe
            solo en este navegador.
          </p>
        </aside>
      </div>

      <div className={styles.confirmCta}>
        <Link className="btn btnPrimary" href="/#catalogo">
          Volver al catálogo
        </Link>
        <Link className="btn btnGhost" href="/#trazabilidad">
          Ver un análisis de lote
        </Link>
      </div>
    </div>
  );
}
