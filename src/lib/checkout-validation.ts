/**
 * Pure, React-free checkout validation.
 *
 * Every validator returns a map of field -> human message in Spanish. An empty
 * object means the group is valid. `now` is optional everywhere so the expiry
 * rule stays deterministic in tests.
 */

export const customerFields = ["firstName", "lastName", "email", "phone"] as const;
export const addressFields = ["line1", "line2", "city", "region", "postalCode"] as const;
export const paymentFields = ["holder", "number", "expiry", "cvc"] as const;

export type CustomerField = (typeof customerFields)[number];
export type AddressField = (typeof addressFields)[number];
export type PaymentField = (typeof paymentFields)[number];

export type CustomerValues = Record<CustomerField, string>;
export type AddressValues = Record<AddressField, string>;
export type PaymentValues = Record<PaymentField, string>;

export type CustomerErrors = Partial<Record<CustomerField, string>>;
export type AddressErrors = Partial<Record<AddressField, string>>;
export type PaymentErrors = Partial<Record<PaymentField, string>>;

export type CardBrand = "Visa" | "Mastercard" | "Amex" | "Tarjeta";

/** Digits of a value: "4242 4242" -> "42424242". */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Standard Luhn (mod 10) checksum. Non-digits are ignored; "" is invalid. */
export function luhn(digits: string): boolean {
  const value = digitsOnly(digits);
  if (value.length === 0) return false;

  let sum = 0;
  let double = false;
  for (let index = value.length - 1; index >= 0; index -= 1) {
    let digit = Number(value[index]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  return sum % 10 === 0;
}

export function detectBrand(digits: string): CardBrand {
  const value = digitsOnly(digits);
  if (value.length === 0) return "Tarjeta";
  if (value.startsWith("4")) return "Visa";
  if (value.startsWith("34") || value.startsWith("37")) return "Amex";

  const four = Number(value.slice(0, 4));
  if (value.length >= 4 && four >= 2221 && four <= 2720) return "Mastercard";

  const two = Number(value.slice(0, 2));
  if (value.length >= 2 && two >= 51 && two <= 55) return "Mastercard";

  return "Tarjeta";
}

/** Groups digits for the card input: "4242424242424242" -> "4242 4242 4242 4242". */
export function formatCardNumber(value: string): string {
  const value_ = digitsOnly(value).slice(0, 19);
  return value_.replace(/(.{4})/g, "$1 ").trimEnd();
}

/** Formats the expiry as the user types: "1234" -> "12/34". */
export function formatExpiry(value: string): string {
  const value_ = digitsOnly(value).slice(0, 4);
  return value_.length > 2 ? `${value_.slice(0, 2)}/${value_.slice(2)}` : value_;
}

export function last4(value: string): string {
  return digitsOnly(value).slice(-4);
}

const EXPIRY_SHAPE = /^(\d{2})\s*\/\s*(\d{2})$/;

/**
 * Parses `MM/YY`. The year is read as 20YY. Returns null when the shape is
 * wrong or the month is out of range.
 */
export function parseExpiry(value: string): { month: number; year: number } | null {
  const match = EXPIRY_SHAPE.exec(value.trim());
  if (!match) return null;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return null;

  return { month, year };
}

/**
 * A card is good through the last day of its month, so "12/24" is still valid
 * during December 2024 and expired in January 2025.
 */
export function isExpired(value: string, now: Date = new Date()): boolean {
  const parsed = parseExpiry(value);
  if (!parsed) return false;

  const expiryMonth = parsed.year * 12 + parsed.month;
  const currentMonth = now.getFullYear() * 12 + (now.getMonth() + 1);
  return expiryMonth < currentMonth;
}

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateCustomer(values: CustomerValues): CustomerErrors {
  const errors: CustomerErrors = {};

  const firstName = values.firstName.trim();
  if (firstName.length === 0) errors.firstName = "Escribí tu nombre.";
  else if (firstName.length < 2) errors.firstName = "El nombre necesita al menos 2 caracteres.";

  const lastName = values.lastName.trim();
  if (lastName.length === 0) errors.lastName = "Escribí tu apellido.";
  else if (lastName.length < 2) errors.lastName = "El apellido necesita al menos 2 caracteres.";

  const email = values.email.trim();
  if (email.length === 0) errors.email = "Escribí tu correo electrónico.";
  else if (!EMAIL_SHAPE.test(email)) errors.email = "Ese correo no parece válido.";

  const phone = digitsOnly(values.phone);
  if (phone.length === 0) errors.phone = "Escribí tu teléfono.";
  else if (phone.length < 7) errors.phone = "El teléfono necesita al menos 7 dígitos.";

  return errors;
}

export function validateAddress(values: AddressValues): AddressErrors {
  const errors: AddressErrors = {};

  const line1 = values.line1.trim();
  if (line1.length === 0) errors.line1 = "Escribí la dirección: calle y número.";
  else if (line1.length < 4) errors.line1 = "La dirección necesita al menos 4 caracteres.";

  if (values.city.trim().length === 0) errors.city = "Escribí la ciudad.";

  if (values.region.trim().length === 0) errors.region = "Escribí el departamento.";

  const postalCode = digitsOnly(values.postalCode);
  if (postalCode.length < 4 || postalCode.length > 10) {
    errors.postalCode = "El código postal tiene entre 4 y 10 dígitos.";
  }

  return errors;
}

export function validateCard(values: PaymentValues, now: Date = new Date()): PaymentErrors {
  const errors: PaymentErrors = {};

  if (values.holder.trim().length === 0) {
    errors.holder = "Escribí el nombre como figura en la tarjeta.";
  }

  const number = digitsOnly(values.number);
  if (number.length === 0) errors.number = "Escribí el número de la tarjeta.";
  else if (number.length < 13 || number.length > 19) {
    errors.number = "El número debe tener entre 13 y 19 dígitos.";
  } else if (!luhn(number)) {
    errors.number = "Ese número no pasa la verificación de la tarjeta.";
  }

  const expiry = values.expiry.trim();
  if (expiry.length === 0) errors.expiry = "Escribí el vencimiento: MM/YY.";
  else if (!EXPIRY_SHAPE.test(expiry)) errors.expiry = "Usá el formato MM/YY, por ejemplo 12/34.";
  else if (!parseExpiry(expiry)) errors.expiry = "El mes tiene que estar entre 01 y 12.";
  else if (isExpired(expiry, now)) errors.expiry = "Esa tarjeta está vencida.";

  const cvc = digitsOnly(values.cvc);
  if (cvc.length < 3 || cvc.length > 4) errors.cvc = "El CVC tiene 3 o 4 dígitos.";

  return errors;
}

/** First field of `fields` that carries a message, in form order. */
export function firstInvalidField<K extends string>(
  fields: readonly K[],
  errors: Partial<Record<K, string>>,
): K | undefined {
  return fields.find((field) => Boolean(errors[field]));
}
