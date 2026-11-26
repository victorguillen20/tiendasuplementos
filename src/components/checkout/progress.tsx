"use client";

import type { CheckoutStep } from "@/lib/checkout-store";
import styles from "./checkout.module.css";

export const checkoutSteps: { id: CheckoutStep; label: string; caption: string }[] = [
  { id: 1, label: "Datos personales", caption: "Quién compra" },
  { id: 2, label: "Envío", caption: "A dónde va" },
  { id: 3, label: "Pago", caption: "Simulado" },
];

export function CheckoutProgress({ step }: { step: CheckoutStep }) {
  return (
    <ol className={styles.progress} aria-label="Pasos del checkout">
      {checkoutSteps.map(({ id, label, caption }) => {
        const state = id === step ? "current" : id < step ? "done" : "todo";
        return (
          <li
            key={id}
            className={styles.progressItem}
            data-state={state}
            aria-current={id === step ? "step" : undefined}
          >
            <span className={`mono ${styles.progressNum}`} aria-hidden="true">
              {state === "done" ? "✓" : String(id).padStart(2, "0")}
            </span>
            <span className={styles.progressText}>
              <span className={styles.progressLabel}>
                <span className="sr">Paso {id} de 3: </span>
                {label}
              </span>
              <span className={styles.progressCaption}>{state === "done" ? "Completo" : caption}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
