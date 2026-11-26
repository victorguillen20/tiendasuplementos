"use client";

import { digitsOnly, type AddressErrors, type AddressValues } from "@/lib/checkout-validation";
import styles from "./checkout.module.css";
import { TextField } from "./text-field";

type AddressStepProps = {
  values: AddressValues;
  errors: AddressErrors;
  onChange: (field: keyof AddressValues, value: string) => void;
  onBlur: (field: keyof AddressValues) => void;
  onNext: () => void;
  onBack: () => void;
};

export function AddressStep({ values, errors, onChange, onBlur, onNext, onBack }: AddressStepProps) {
  return (
    <form
      className={styles.panel}
      noValidate
      aria-labelledby="checkout-step-address"
      onSubmit={(event) => {
        event.preventDefault();
        onNext();
      }}
    >
      <div className={styles.stepHead}>
        <h2
          id="checkout-step-address"
          className={styles.stepTitle}
          tabIndex={-1}
        >
          Envío
        </h2>
        <p className={styles.stepText}>
          Despachamos a todo el país en 24 horas hábiles. El envío gratis arranca en $150.000.
        </p>
      </div>

      <div className={styles.grid}>
        <TextField
          field="line1"
          label="Dirección"
          value={values.line1}
          onChange={(value) => onChange("line1", value)}
          onBlur={() => onBlur("line1")}
          error={errors.line1}
          autoComplete="address-line1"
          placeholder="Calle 45 #12-30"
          full
        />
        <TextField
          field="line2"
          label="Apartamento u oficina (opcional)"
          value={values.line2}
          onChange={(value) => onChange("line2", value)}
          autoComplete="address-line2"
          required={false}
          placeholder="Apto 502, torre B"
          full
        />
        <TextField
          field="city"
          label="Ciudad"
          value={values.city}
          onChange={(value) => onChange("city", value)}
          onBlur={() => onBlur("city")}
          error={errors.city}
          autoComplete="address-level2"
          placeholder="Bogotá"
        />
        <TextField
          field="region"
          label="Departamento"
          value={values.region}
          onChange={(value) => onChange("region", value)}
          onBlur={() => onBlur("region")}
          error={errors.region}
          autoComplete="address-level1"
          placeholder="Cundinamarca"
        />
        <TextField
          field="postalCode"
          label="Código postal"
          inputMode="numeric"
          value={values.postalCode}
          onChange={(value) => onChange("postalCode", digitsOnly(value).slice(0, 10))}
          onBlur={() => onBlur("postalCode")}
          error={errors.postalCode}
          autoComplete="postal-code"
          placeholder="110111"
          hint="Entre 4 y 10 dígitos."
          maxLength={10}
          full
        />
      </div>

      <div className={styles.actions}>
        <button type="button" className="btn btnGhost" onClick={onBack}>
          Volver
        </button>
        <button type="submit" className="btn btnPrimary">
          Continuar al pago
        </button>
      </div>
    </form>
  );
}
