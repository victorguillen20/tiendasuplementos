import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { ProductDetail } from "@/components/product-detail";
import { HeroStage } from "@/components/hero-stage";
import { isTubModelAvailable } from "@/lib/model-available";
import { getProduct, products } from "@/lib/products";
import styles from "./page.module.css";

type ProductParams = { slug: string };

export function generateStaticParams(): ProductParams[] {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ProductParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Producto no encontrado — NÚCLEO" };
  }

  return {
    title: `${product.name} — NÚCLEO`,
    description: product.blurb,
  };
}

export default async function ProductPage({ params }: { params: Promise<ProductParams> }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const related = [
    ...products.filter((item) => item.slug !== product.slug && item.goal === product.goal),
    ...products.filter((item) => item.slug !== product.slug && item.goal !== product.goal),
  ].slice(0, 3);

  return (
    <div className={`wrap ${styles.page}`}>
      <nav className={styles.crumbs} aria-label="Ruta de navegación">
        <Link href="/">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className={styles.pdp}>
        <div className={styles.stage}>
          <HeroStage
            spec={product.label}
            photo={product.photo}
            photoAlt={`Packshot de ${product.name}`}
            modelAvailable={isTubModelAvailable()}
            description={`Envase de ${product.name} de frente, con su etiqueta: lote ${product.label.batch} y ${product.label.purity}.`}
          />
        </div>

        <ProductDetail product={product} />
      </div>

      <section className={styles.related} aria-labelledby="relacionados-title">
        <div className={styles.relatedHead}>
          <h2 id="relacionados-title" className={styles.relatedTitle}>
            También te puede servir
          </h2>
          <p className={styles.relatedText}>
            Tres fórmulas del mismo laboratorio, con su lote y su análisis publicados.
          </p>
        </div>

        <div className={styles.relatedGrid}>
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
