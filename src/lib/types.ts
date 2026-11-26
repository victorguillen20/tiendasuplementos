export type Goal = "fuerza" | "recuperacion" | "energia" | "salud";

export type LabelSpec = {
  /** Brand line printed across the top of the tub. */
  brand: string;
  /** Two display lines, uppercase. */
  line1: string;
  line2: string;
  /** Small caption under the divider. */
  meta: string;
  /** Batch code, bottom-left of the label. */
  batch: string;
  /** Purity figure, bottom-right of the label. */
  purity: string;
  /** Accent colour for the label rules. */
  accent: string;
};

export type Product = {
  slug: string;
  name: string;
  goal: Goal;
  /** Short format line, e.g. "300 g · 60 servicios". */
  format: string;
  /** Local product photo (third-party, see src/lib/credits.ts). */
  photo: string;
  /** Price in COP. */
  price: number;
  badge?: "mas-vendido" | "nuevo";
  blurb: string;
  description: string;
  ingredients: string[];
  analysis: { label: string; value: string }[];
  label: LabelSpec;
};

export type CartLine = { slug: string; qty: number };

export type Order = {
  id: string;
  createdAt: string;
  items: { slug: string; name: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  address: { line1: string; line2: string; city: string; region: string; postalCode: string };
  payment: { brand: string; last4: string };
};
