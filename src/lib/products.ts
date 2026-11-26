import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "creatina-monohidratada",
    name: "Creatina Monohidratada",
    goal: "fuerza",
    format: "300 g · 60 servicios",
    photo: "/products/creatina-monohidratada.png",
    price: 89_900,
    badge: "mas-vendido",
    blurb: "Monohidrato micronizado, sin sabor, 5 g por servicio.",
    description:
      "El monohidrato es la forma con más evidencia y la única que necesitás. Micronizada para disolverse sin grumos y sin sabor para mezclar con lo que ya tomás.",
    ingredients: ["Creatina monohidratada micronizada"],
    analysis: [
      { label: "Creatina por servicio", value: "5 g" },
      { label: "Pureza declarada", value: "99.8%" },
      { label: "Servicios por envase", value: "60" },
      { label: "Sabor", value: "Sin sabor" },
    ],
    label: {
      brand: "NÚCLEO",
      line1: "CREATINA",
      line2: "MONOHIDRATADA",
      meta: "300 g · 60 SERVICIOS · SIN SABOR",
      batch: "LOTE NC-2411-B",
      purity: "PUREZA 99.8%",
      accent: "#7ec8ff",
    },
  },
  {
    slug: "proteina-whey-isolatada",
    name: "Proteína Whey Isolatada",
    goal: "recuperacion",
    format: "2 lb · 30 servicios",
    photo: "/products/proteina-whey-isolatada.png",
    price: 189_900,
    blurb: "Isolado de suero, 27 g de proteína por servicio.",
    description:
      "Isolado de suero filtrado en frío. Veintisiete gramos de proteína por servicio con muy poca lactosa, para recuperar sin inflamarte.",
    ingredients: ["Isolado de proteína de suero", "Sabor natural vainilla", "Stevia"],
    analysis: [
      { label: "Proteína por servicio", value: "27 g" },
      { label: "Carbohidratos", value: "1.2 g" },
      { label: "Servicios por envase", value: "30" },
      { label: "Sabor", value: "Vainilla" },
    ],
    label: {
      brand: "NÚCLEO",
      line1: "WHEY",
      line2: "ISOLATE",
      meta: "2 lb · 30 SERVICIOS · VAINILLA",
      batch: "LOTE NW-2409-A",
      purity: "27 g PROTEÍNA",
      accent: "#57e6ff",
    },
  },
  {
    slug: "pre-entreno-volt",
    name: "Pre-Entreno Volt",
    goal: "energia",
    format: "30 servicios · 320 mg cafeína",
    photo: "/products/pre-entreno-volt.png",
    price: 119_900,
    badge: "nuevo",
    blurb: "320 mg de cafeína, 6 g de citrulina, sin blends propietarios.",
    description:
      "Cafeína y citrulina con dosis a la vista. Sin blend propietario, así sabés exactamente qué estás tomando antes de entrenar.",
    ingredients: ["Citrulina malato", "Cafeína anhidra", "Beta-alanina", "Tirosina"],
    analysis: [
      { label: "Cafeína", value: "320 mg" },
      { label: "Citrulina", value: "6 g" },
      { label: "Beta-alanina", value: "3.2 g" },
      { label: "Servicios por envase", value: "30" },
    ],
    label: {
      brand: "NÚCLEO",
      line1: "VOLT",
      line2: "PRE-ENTRENO",
      meta: "30 SERVICIOS · 320 MG CAFEÍNA",
      batch: "LOTE NV-2501-C",
      purity: "SIN BLENDS",
      accent: "#ffb457",
    },
  },
  {
    slug: "omega-3-ultra",
    name: "Omega 3 Ultra",
    goal: "salud",
    format: "90 cápsulas",
    photo: "/products/omega-3-ultra.png",
    price: 74_900,
    blurb: "1.100 mg de EPA/DHA por cápsula, aceite de pescado purificado.",
    description:
      "EPA y DHA en proporción útil, con aceite purificado por destilación molecular para eliminar metales pesados.",
    ingredients: ["Aceite de pescado purificado", "Cápsula de gelatina", "Vitamina E"],
    analysis: [
      { label: "EPA + DHA", value: "1.100 mg" },
      { label: "Cápsulas", value: "90" },
      { label: "Metales pesados", value: "No detectables" },
      { label: "Origen", value: "Pesca certificada" },
    ],
    label: {
      brand: "NÚCLEO",
      line1: "OMEGA",
      line2: "3 ULTRA",
      meta: "90 CÁPSULAS · EPA/DHA 1.100 MG",
      batch: "LOTE NO-2405-D",
      purity: "PURIFICADO",
      accent: "#7ec8ff",
    },
  },
  {
    slug: "multirx-multivitaminico",
    name: "Multivitamínico MultiRX",
    goal: "salud",
    format: "60 cápsulas",
    photo: "/products/multirx-60ct.png",
    price: 79_900,
    blurb: "Cobertura diaria de vitaminas y minerales en una cápsula.",
    description:
      "Un multivitamínico de espectro amplio para cubrir los huecos de la dieta diaria: vitaminas del complejo B, C, D, E y los minerales que más se quedan cortos. Sin megadosis ni blends escondidos.",
    ingredients: [
      "Vitaminas A, C, D, E, K y complejo B",
      "Zinc, selenio, cobre y manganeso",
      "Cápsula vegetal",
    ],
    analysis: [
      { label: "Vitaminas declaradas", value: "13" },
      { label: "Minerales", value: "8" },
      { label: "Cápsulas", value: "60" },
      { label: "Dosis diaria", value: "1 cápsula" },
    ],
    label: {
      brand: "NÚCLEO",
      line1: "MULTI",
      line2: "RX",
      meta: "60 CÁPSULAS · 13 VITAMINAS",
      batch: "LOTE NM-2412-A",
      purity: "ESPECTRO AMPLIO",
      accent: "#57e6ff",
    },
  },
  {
    slug: "vitamina-d3-k2",
    name: "Vitamina D3 + K2",
    goal: "salud",
    format: "60 cápsulas",
    photo: "/products/vitamina-d3-k2.png",
    price: 54_900,
    blurb: "D3 con K2 para dirigir el calcio al hueso.",
    description:
      "D3 de origen lanolina con K2 menaquinona-7, la combinación que dirige el calcio al hueso en lugar de las arterias.",
    ingredients: ["Colecalciferol (D3)", "Menaquinona-7 (K2)", "Aceite de oliva", "Cápsula vegetal"],
    analysis: [
      { label: "Vitamina D3", value: "2.000 UI" },
      { label: "Vitamina K2", value: "100 mcg" },
      { label: "Cápsulas", value: "60" },
      { label: "Base", value: "Aceite de oliva" },
    ],
    label: {
      brand: "NÚCLEO",
      line1: "D3 + K2",
      line2: "DIARIO",
      meta: "60 CÁPSULAS · 2.000 UI",
      batch: "LOTE ND-2410-B",
      purity: "MK-7",
      accent: "#7ec8ff",
    },
  },
];

export const goals = [
  { value: "todos", label: "Todos" },
  { value: "fuerza", label: "Fuerza" },
  { value: "recuperacion", label: "Recuperación" },
  { value: "energia", label: "Energía" },
  { value: "salud", label: "Salud base" },
] as const;

export const goalLabel: Record<string, string> = {
  fuerza: "Fuerza",
  recuperacion: "Recuperación",
  energia: "Energía",
  salud: "Salud base",
};

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
