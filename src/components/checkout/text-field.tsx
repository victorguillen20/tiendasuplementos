"use client";

import styles from "./checkout.module.css";

/** Stable DOM id for a checkout field, so the page can focus the first error. */
export function fieldId(field: string): string {
  return `checkout-${field}`;
}

type TextFieldProps = {
  /** Field key; the input id becomes `checkout-<field>`. */
  field: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  hint?: string;
  type?: "text" | "email" | "tel";
  inputMode?: "text" | "email" | "tel" | "numeric";
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
  full?: boolean;
};

/**
 * Label + input + optional hint and error, wired for assistive tech:
 * every input has a <label for>, and errors are linked through
 * aria-describedby and announced with role="alert".
 */
export function TextField({
  field,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  type = "text",
  inputMode,
  autoComplete,
  placeholder,
  maxLength,
  required = true,
  full = false,
}: TextFieldProps) {
  const id = fieldId(field);
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ");

  return (
    <div className={`field ${full ? styles.gridFull : ""}`}>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="input"
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
      />
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
