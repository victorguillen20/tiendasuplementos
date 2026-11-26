"use client";

import type { CustomerErrors, CustomerValues } from "@/lib/checkout-validation";
import styles from "./checkout.module.css";
import { TextField } from "./text-field";

type CustomerStepProps = {
  values: CustomerValues;
  errors: CustomerErrors;
  onChange: (field: keyof CustomerValues, value: string) => void;
  onBlur: (field: keyof CustomerValues) => void;
  onNext: () => void;
};

export function CustomerStep({ values, errors, onChange, onBlur, onNext }: CustomerStepProps) {
  return (
    <form
      className={styles.panel}
      noValidate
      aria-labelledby="checkout-step-customer"
      onSubmit={(event) => {
        event.preventDefault();
        onNext();
      }}
    >
      <div className={styles.stepHead}>
        <h2
          id="checkout-step-customer"
          className={styles.stepTitle}
          tabIndex={-1}
        >
          Datos personales
        </h2>
        <p className={styles.stepText}>
          Los usamos para el comprobante y el aviso de despacho. En esta demo nada sale de tu
          navegador.
        </p>
      </div>

      <div className={styles.grid}>
        <TextField
          field="firstName"
          label="Nombre"
          value={values.firstName}
          onChange={(value) => onChange("firstName", value)}
          onBlur={() => onBlur("firstName")}
          error={errors.firstName}
          autoComplete="given-name"
          placeholder="Ana"
        />
        <TextField
          field="lastName"
          label="Apellido"
          value={values.lastName}
          onChange={(value) => onChange("lastName", value)}
          onBlur={() => onBlur("lastName")}
          error={errors.lastName}
          autoComplete="family-name"
          placeholder="Rojas"
        />
        <TextField
          field="email"
          label="Correo electrónico"
          type="email"
          inputMode="email"
          value={values.email}
          onChange={(value) => onChange("email", value)}
          onBlur={() => onBlur("email")}
          error={errors.email}
          autoComplete="email"
          placeholder="ana@correo.com"
          hint="Ahí llega el número de guía."
          full
        />
        <TextField
          field="phone"
          label="Teléfono"
          type="tel"
          inputMode="tel"
          value={values.phone}
          onChange={(value) => onChange("phone", value)}
          onBlur={() => onBlur("phone")}
          error={errors.phone}
          autoComplete="tel"
          placeholder="300 123 4567"
          hint="Mínimo 7 dígitos, con indicativo si querés."
          full
        />
      </div>

      <div className={`${styles.actions} ${styles.actionsEnd}`}>
        <button type="submit" className="btn btnPrimary">
          Continuar al envío
        </button>
      </div>
    </form>
  );
}
