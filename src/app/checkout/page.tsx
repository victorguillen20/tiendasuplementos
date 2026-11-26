"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AddressStep } from "@/components/checkout/address-step";
import styles from "@/components/checkout/checkout.module.css";
import { CustomerStep } from "@/components/checkout/customer-step";
import { OrderSummary } from "@/components/checkout/order-summary";
import { PaymentStep } from "@/components/checkout/payment-step";
import { CheckoutProgress } from "@/components/checkout/progress";
import { fieldId } from "@/components/checkout/text-field";
import { useCart } from "@/lib/cart";
import {
  addressFields,
  customerFields,
  firstInvalidField,
  paymentFields,
  validateAddress,
  validateCard,
  validateCustomer,
  type AddressErrors,
  type AddressValues,
  type CustomerErrors,
  type CustomerValues,
  type PaymentErrors,
  type PaymentValues,
} from "@/lib/checkout-validation";
import { useCheckout } from "@/lib/checkout-store";

/** Simulated authorisation delay, in milliseconds. */
const AUTHORIZATION_MS = 900;

const STEP_HEADINGS = ["checkout-step-customer", "checkout-step-address", "checkout-step-payment"];

/** Sets, refreshes, or removes one field message without touching the others. */
function patchField<K extends string>(
  previous: Partial<Record<K, string>>,
  field: K,
  message: string | undefined,
): Partial<Record<K, string>> {
  const next: Partial<Record<K, string>> = { ...previous };
  if (message) next[field] = message;
  else delete next[field];
  return next;
}

export default function CheckoutPage() {
  const router = useRouter();

  const lines = useCart((state) => state.lines);
  const clear = useCart((state) => state.clear);

  const step = useCheckout((state) => state.step);
  const customer = useCheckout((state) => state.customer);
  const address = useCheckout((state) => state.address);
  const payment = useCheckout((state) => state.payment);
  const setStep = useCheckout((state) => state.setStep);
  const setCustomer = useCheckout((state) => state.setCustomer);
  const setAddress = useCheckout((state) => state.setAddress);
  const setPayment = useCheckout((state) => state.setPayment);
  const reset = useCheckout((state) => state.reset);
  const placeOrder = useCheckout((state) => state.placeOrder);

  const [customerErrors, setCustomerErrors] = useState<CustomerErrors>({});
  const [addressErrors, setAddressErrors] = useState<AddressErrors>({});
  const [paymentErrors, setPaymentErrors] = useState<PaymentErrors>({});
  const [pending, setPending] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focusTarget, setFocusTarget] = useState<string | null>(null);

  const timer = useRef<number | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    setMounted(true);
    // A placed order belongs to /checkout/confirmacion: a fresh visit starts clean.
    if (useCheckout.getState().order) reset();
  }, [reset]);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  // Field-level focus for validation failures, after the target has rendered.
  useEffect(() => {
    if (!focusTarget) return;
    document.getElementById(fieldId(focusTarget))?.focus();
    setFocusTarget(null);
  }, [focusTarget, step]);

  // Move focus to the step heading when the step actually changes.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    document.getElementById(STEP_HEADINGS[step - 1])?.focus();
  }, [step]);

  const changeCustomer = (field: keyof CustomerValues, value: string) => {
    setCustomer({ [field]: value });
    const next = { ...customer, [field]: value };
    setCustomerErrors((previous) => patchField(previous, field, validateCustomer(next)[field]));
  };

  const blurCustomer = (field: keyof CustomerValues) => {
    setCustomerErrors((previous) => patchField(previous, field, validateCustomer(customer)[field]));
  };

  const changeAddress = (field: keyof AddressValues, value: string) => {
    setAddress({ [field]: value });
    const next = { ...address, [field]: value };
    setAddressErrors((previous) => patchField(previous, field, validateAddress(next)[field]));
  };

  const blurAddress = (field: keyof AddressValues) => {
    setAddressErrors((previous) => patchField(previous, field, validateAddress(address)[field]));
  };

  const changePayment = (field: keyof PaymentValues, value: string) => {
    setPayment({ [field]: value });
    const next = { ...payment, [field]: value };
    setPaymentErrors((previous) => patchField(previous, field, validateCard(next)[field]));
  };

  const blurPayment = (field: keyof PaymentValues) => {
    setPaymentErrors((previous) => patchField(previous, field, validateCard(payment)[field]));
  };

  const goToShipping = () => {
    const next = validateCustomer(customer);
    setCustomerErrors(next);
    const invalid = firstInvalidField(customerFields, next);
    if (invalid) {
      setFocusTarget(invalid);
      return;
    }
    setStep(2);
  };

  const goToPayment = () => {
    const next = validateAddress(address);
    setAddressErrors(next);
    const invalid = firstInvalidField(addressFields, next);
    if (invalid) {
      setFocusTarget(invalid);
      return;
    }
    setStep(3);
  };

  const submitOrder = () => {
    if (pending) return;

    const customerCheck = validateCustomer(customer);
    const addressCheck = validateAddress(address);
    const paymentCheck = validateCard(payment);

    setCustomerErrors(customerCheck);
    setAddressErrors(addressCheck);
    setPaymentErrors(paymentCheck);

    const invalidCustomer = firstInvalidField(customerFields, customerCheck);
    if (invalidCustomer) {
      setStep(1);
      setFocusTarget(invalidCustomer);
      return;
    }

    const invalidAddress = firstInvalidField(addressFields, addressCheck);
    if (invalidAddress) {
      setStep(2);
      setFocusTarget(invalidAddress);
      return;
    }

    const invalidPayment = firstInvalidField(paymentFields, paymentCheck);
    if (invalidPayment) {
      setFocusTarget(invalidPayment);
      return;
    }

    setPending(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setPlaced(true);
      placeOrder(useCart.getState().lines);
      clear();
      router.push("/checkout/confirmacion");
    }, AUTHORIZATION_MS);
  };

  if (!mounted || placed) {
    return (
      <div className={`wrap ${styles.page}`}>
        <p className={styles.loading} role="status">
          {placed ? "Pedido registrado. Abriendo la confirmación…" : "Preparando el checkout…"}
        </p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className={`wrap ${styles.page}`}>
        <header className={styles.head}>
          <p className="eyebrow">Checkout simulado</p>
          <h1 className={styles.title}>No hay nada para pagar</h1>
          <p className={styles.lede}>
            El carrito está vacío. Elegí un producto del catálogo y volvé: el pedido se arma en tres
            pasos.
          </p>
        </header>
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>Tu carrito está vacío</p>
          <p className={styles.emptyText}>
            Seis productos, todos con la dosis declarada en la etiqueta y el análisis del lote a la
            vista.
          </p>
          <Link className={`btn btnPrimary ${styles.emptyCta}`} href="/#catalogo">
            Ver el catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`wrap ${styles.page}`}>
      <header className={styles.head}>
        <p className="eyebrow">Checkout simulado</p>
        <h1 className={styles.title}>Finalizá el pedido</h1>
        <p className={styles.lede}>
          Tres pasos: datos, envío y tarjeta. La autorización es una simulación: no se cobra nada y
          no se guarda ningún dato de pago.
        </p>
      </header>

      <CheckoutProgress step={step} />

      <div className={styles.layout}>
        <div className={styles.formColumn}>
          {step === 1 && (
            <CustomerStep
              values={customer}
              errors={customerErrors}
              onChange={changeCustomer}
              onBlur={blurCustomer}
              onNext={goToShipping}
            />
          )}
          {step === 2 && (
            <AddressStep
              values={address}
              errors={addressErrors}
              onChange={changeAddress}
              onBlur={blurAddress}
              onNext={goToPayment}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <PaymentStep
              values={payment}
              errors={paymentErrors}
              pending={pending}
              onChange={changePayment}
              onBlur={blurPayment}
              onSubmit={submitOrder}
              onBack={() => setStep(2)}
            />
          )}
        </div>

        <OrderSummary lines={lines} />
      </div>
    </div>
  );
}
