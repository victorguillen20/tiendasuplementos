"use client";

import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { stripePublishableKey } from "@/lib/stripe-public";
import styles from "./stripe-payment.module.css";

const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;

/** Stripe.js surface, themed to the store instead of the default white card. */
const appearance = {
  theme: "night" as const,
  variables: {
    colorPrimary: "#7ec8ff",
    colorBackground: "#0c0f11",
    colorText: "#eef2f4",
    colorDanger: "#ff7a6b",
    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
    borderRadius: "10px",
  },
};

type Props = {
  onApproved: () => void;
  onBack: () => void;
};

function PayWithLink({ amount, onApproved, onBack }: Props & { amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const pay = async () => {
    if (!stripe || !elements) return;
    setSubmitting(true);
    setMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      // Card and Link authorise in place; redirect-based methods still get a URL.
      confirmParams: { return_url: `${window.location.origin}/checkout/confirmacion` },
      redirect: "if_required",
    });

    if (error) {
      setMessage(error.message ?? "No pudimos autorizar el pago. Probá de nuevo.");
      setSubmitting(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === "succeeded") {
      onApproved();
      return;
    }

    setMessage("El pago quedó pendiente de confirmación por el emisor.");
    setSubmitting(false);
  };

  return (
    <form
      className={styles.panel}
      aria-labelledby="checkout-step-payment"
      aria-busy={submitting || undefined}
      onSubmit={(event) => {
        event.preventDefault();
        void pay();
      }}
    >
      <div className={styles.stepHead}>
        <h2 id="checkout-step-payment" className={styles.stepTitle} tabIndex={-1}>
          Pago
        </h2>
        <p className={styles.stepText}>
          Autorización real con Stripe. Si tenés cuenta de Link, el pago se confirma con tu número
          de teléfono y tu tarjeta guardada; si no, cargás la tarjeta acá mismo.
        </p>
      </div>

      <div className={styles.notice}>
        <span className={styles.noticeMark}>Stripe</span>
        <div>
          <p className={styles.noticeText}>
            Total a pagar <strong className="mono">{money(amount)}</strong>. Los datos de la tarjeta
            se ingresan en campos de Stripe: nunca pasan por nuestro servidor ni se guardan.
          </p>
        </div>
      </div>

      <PaymentElement options={{ layout: "tabs" }} />

      {message && (
        <p className={styles.payError} role="alert">
          {message}
        </p>
      )}

      <div className={styles.actions}>
        <button type="button" className={styles.back} onClick={onBack} disabled={submitting}>
          Volver
        </button>
        <button type="submit" className={styles.confirm} disabled={!stripe || submitting}>
          {submitting ? "Autorizando…" : "Confirmar pedido"}
        </button>
      </div>

      <p className={styles.powered}>
        Powered by <strong>stripe</strong> · Link
      </p>
    </form>
  );
}

/**
 * Renders the real Stripe Payment Element (Link included) when keys exist.
 * Returns null when Stripe is not configured, so the caller keeps its own flow.
 */
export function StripePayment({ onApproved, onBack }: Props) {
  const lines = useCart((state) => state.lines);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [amount, setAmount] = useState(0);
  const [failure, setFailure] = useState<string | null>(null);

  useEffect(() => {
    if (!stripePromise) return;
    let alive = true;

    fetch("/api/payments/intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines }),
    })
      .then(async (response) => {
        const data = (await response.json()) as {
          configured?: boolean;
          clientSecret?: string;
          amount?: number;
          error?: string;
        };
        if (!alive) return;
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
          setAmount(data.amount ?? 0);
        } else {
          setFailure(data.error ?? "No pudimos iniciar el pago con Stripe.");
        }
      })
      .catch(() => {
        if (alive) setFailure("No pudimos contactar a Stripe.");
      });

    return () => {
      alive = false;
    };
  }, [lines]);

  if (!stripePromise) return null;

  if (failure) {
    return (
      <div className={styles.panel}>
        <h2 id="checkout-step-payment" className={styles.stepTitle} tabIndex={-1}>
          Pago
        </h2>
        <p className={styles.payError} role="alert">
          {failure}
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.back} onClick={onBack}>
            Volver
          </button>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className={styles.panel} aria-busy="true">
        <h2 id="checkout-step-payment" className={styles.stepTitle} tabIndex={-1}>
          Pago
        </h2>
        <p className={styles.stepText}>Preparando el pago seguro…</p>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
      <PayWithLink amount={amount} onApproved={onApproved} onBack={onBack} />
    </Elements>
  );
}
