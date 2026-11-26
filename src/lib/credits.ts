/**
 * Third-party asset attribution.
 *
 * Two kinds of product photography appear in this demo:
 *
 * - `brand`: official packshots published by the brand that makes the product.
 *   They are third-party copyrighted marketing assets, used here only as visual
 *   reference inside a non-commercial demo. Publishing a live store with them
 *   requires written authorisation from the brand owner (or distributor rights).
 * - `openfoodfacts`: user-contributed photos published under CC BY-SA 4.0, which
 *   require attribution and keep the same licence for any modified version.
 */

export type PhotoKind = "brand" | "openfoodfacts";

export type PhotoCredit = {
  /** Matches the product slug, so a product can look its credit up by slug. */
  slug: string;
  /** Repository path of the local copy. */
  image: string;
  /** Product name as published by the source. */
  productName: string;
  brand: string;
  kind: PhotoKind;
  license: string;
  licenseUrl?: string;
  /** Where the image was obtained. */
  sourceUrl: string;
  sourceLabel: string;
};

function brandPhoto(entry: {
  slug: string;
  productName: string;
  brand: string;
  handle: string;
  extension?: string;
}): PhotoCredit {
  return {
    slug: entry.slug,
    image: `/products/${entry.slug}.${entry.extension ?? "png"}`,
    productName: entry.productName,
    brand: entry.brand,
    kind: "brand",
    license: "Imagen oficial de la marca",
    sourceUrl: `https://dragonpharmalabs.com/products/${entry.handle}`,
    sourceLabel: "Dragon Pharma",
  };
}

export const photoCredits: PhotoCredit[] = [
  brandPhoto({
    slug: "creatina-monohidratada",
    productName: "Creatine Monohydrate",
    brand: "Dragon Pharma",
    handle: "creatine-monohydrate",
  }),
  brandPhoto({
    slug: "proteina-whey-isolatada",
    productName: "WheyPhorm",
    brand: "Dragon Pharma",
    handle: "wheyphorm",
  }),
  brandPhoto({
    slug: "pre-entreno-volt",
    productName: "Venom",
    brand: "Dragon Pharma",
    handle: "venom-extremely-potent-pre-workout",
  }),
  brandPhoto({
    slug: "omega-3-ultra",
    productName: "Omega 3 - 60ct",
    brand: "Dragon Pharma",
    handle: "omega-3",
  }),
  {
    slug: "multirx-multivitaminico",
    image: "/products/multirx-60ct.png",
    productName: "MultiRX - 60ct",
    brand: "Dragon Pharma",
    kind: "brand",
    license: "Imagen oficial de la marca",
    sourceUrl: "https://dragonpharmalabs.com/products/multirx-60ct",
    sourceLabel: "Dragon Pharma",
  },
  brandPhoto({
    slug: "vitamina-d3-k2",
    productName: "Vitamin D3-K2 - 60ct",
    brand: "Dragon Pharma",
    handle: "vitamin-d3-k2-60ct",
  }),
];

export const photoCreditBySlug: Record<string, PhotoCredit> = Object.fromEntries(
  photoCredits.map((credit) => [credit.slug, credit]),
);

/**
 * 3D model slot. Drop a GLB at `public/models/tub.glb` and the hero swaps the
 * procedural tub for it; until then the procedural tub stays in charge.
 */
export const modelCredit = {
  title: "Protein Supplement Jar",
  author: "Iron_bound",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  sourceUrl:
    "https://sketchfab.com/3d-models/protein-supplement-jar-252a7ae0ee194f03a0e545f0c44d0d0a",
  slot: "/models/tub.glb",
};
