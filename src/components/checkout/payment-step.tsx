"use client";

import {
  detectBrand,
  digitsOnly,
  formatCardNumber,
  formatExpiry,
  type PaymentErrors,
  type PaymentValues,
} from "@/lib/checkout-validation";import styles from "./checkout.module.css";
import dynamic from "next/dynamic";
import { stripeConfigured } from "@/lib/stripe-public";
import { TextField } from "./text-field";

// Loaded only when a publishable key exists, so the simulated checkout never
// pulls Stripe.js into the page.
const StripePayment = dynamic(
  () => import("./stripe-payment").then((mod) => mod.StripePayment),
  { ssr: false, loading: () => null },
);

type PaymentStepProps = {
  values: PaymentValues;
  errors: PaymentErrors;
  pending: boolean;
  onChange: (field: keyof PaymentValues, value: string) => void;
  onBlur: (field: keyof PaymentValues) => void;
  onSubmit: () => void;
  onBack: () => void;
};

export function PaymentStep({
  values,
  errors,
  pending,
  onChange,
  onBlur,
  onSubmit,
  onBack,
}: PaymentStepProps) {
  const digits = digitsOnly(values.number);
  const brand = detectBrand(values.number);

  if (stripeConfigured) {
    return <StripePayment onApproved={onSubmit} onBack={onBack} />;
  }

  return (
    <form
      className={styles.panel}
      noValidate
      aria-labelledby="checkout-step-payment"
      aria-busy={pending || undefined}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className={styles.stepHead}>
        <h2
          id="checkout-step-payment"
          className={styles.stepTitle}
          tabIndex={-1}
        >
          Pago
        </h2>
        <p className={styles.stepText}>
          Simulación de la autorización con tarjeta. Revisamos la forma del número, el vencimiento
          y el CVC, pero no hay ningún cobro ni conexión con un banco.
        </p>
      </div>

      <div className={styles.notice}>
        <span className={styles.noticeMark}>Demo</span>
        <div>
          <p className={styles.noticeText}>
            No se cobra nada y no se guarda ningún dato de tarjeta: al confirmar se descarta el
            número y el pedido queda solo en tu navegador.
          </p>
          <p className={`mono ${styles.testCard}`}>
            4242 4242 4242 4242 · 12/34 · 123
          </p>
        </div>
      </div>

      <div className={styles.grid}>
        <TextField
          field="holder"
          label="Nombre en la tarjeta"
          value={values.holder}
          onChange={(value) => onChange("holder", value)}
          onBlur={() => onBlur("holder")}
          error={errors.holder}
          autoComplete="cc-name"
          placeholder="ANA ROJAS"
          full
        />
        <TextField
          field="number"
          label="Número de tarjeta"
          inputMode="numeric"
          value={values.number}
          onChange={(value) => onChange("number", formatCardNumber(value))}
          onBlur={() => onBlur("number")}
          error={errors.number}
          autoComplete="cc-number"
          placeholder="4242 4242 4242 4242"
          maxLength={23}
          full
        />
        <TextField
          field="expiry"
          label="Vencimiento"
          inputMode="numeric"
          value={values.expiry}
          onChange={(value) => onChange("expiry", formatExpiry(value))}
          onBlur={() => onBlur("expiry")}
          error={errors.expiry}
          autoComplete="cc-exp"
          placeholder="MM/YY"
          maxLength={5}
        />
        <TextField
          field="cvc"
          label="CVC"
          inputMode="numeric"
          value={values.cvc}
          onChange={(value) => onChange("cvc", digitsOnly(value).slice(0, 4))}
          onBlur={() => onBlur("cvc")}
          error={errors.cvc}
          autoComplete="cc-csc"
          placeholder="123"
          hint="3 o 4 dígitos del reverso."
          maxLength={4}
        />
      </div>

      <p className={styles.brandRow}>
        {digits.length >= 2 ? (
          <>
            <span className="pill">{brand}</span>
            <span className="mono">
              {digits.length >= 13 ? `···· ${digits.slice(-4)}` : `${digits.length} dígitos`}
            </span>
          </>
        ) : (
          <span>El tipo de tarjeta se detecta al escribir los primeros dígitos.</span>
        )}
      </p>

      <div className={styles.actions}>
        <button type="button" className="btn btnGhost" onClick={onBack} disabled={pending}>
          Volver
        </button>
        <button type="submit" className="btn btnPrimary" disabled={pending}>
          {pending ? "Autorizando…" : "Confirmar pedido"}
        </button>
      </div>
      <p className={`sr ${styles.note}`} role="status">
        {pending ? "Autorizando el pago simulado." : ""}
      </p>
    </form>
  );
}
