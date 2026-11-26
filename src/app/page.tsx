import Link from "next/link";
import { CatalogShelf } from "@/components/catalog-shelf";
import { HeroStage } from "@/components/hero-stage";
import { goalLabel, products } from "@/lib/products";
import { isTubModelAvailable } from "@/lib/model-available";
import styles from "./page.module.css";

const hero = products[0];

const goalSummary = (["fuerza", "recuperacion", "energia", "salud"] as const).map((goal) => ({
  goal,
  count: products.filter((product) => product.goal === goal).length,
}));

export default function HomePage() {
  return (
    <>
      <div className="wrap">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.copy}>
            <p className="eyebrow">Fórmulas con dosis declaradas</p>
            <h1 id="hero-title" className={styles.title}>
              Lo que tomás,
              <br />
              <em>medido</em> al gramo.
            </h1>
            <p className={styles.lede}>
              Cada lote entra al laboratorio, se analiza y se publica su certificado. Sin blends
              propietarios, sin dosis escondidas: la etiqueta y el análisis dicen lo mismo.
            </p>

            <dl className={styles.specs}>
              <div>
                <dt>Rellenos</dt>
                <dd className="mono">0</dd>
              </div>
              <div>
                <dt>Lote analizado</dt>
                <dd className="mono">100%</dd>
              </div>
              <div>
                <dt>Certificado</dt>
                <dd className="mono">24 h</dd>
              </div>
            </dl>

            <div className={styles.actions}>
              <Link className="btn btnPrimary" href="#catalogo">
                Ver el catálogo
              </Link>
              <Link className="btn btnGhost" href="#trazabilidad">
                Ver un análisis real
              </Link>
            </div>

            <p className={styles.note}>
              Contenido de demostración. Precios y certificados son ilustrativos.
            </p>
          </div>

          <HeroStage
            spec={hero.label}
            photo={hero.photo}
            photoAlt={`Packshot de ${hero.name}`}
            className={styles.stage}
            modelAvailable={isTubModelAvailable()}
            description={`Envase de ${hero.name} de frente, con su etiqueta: lote ${hero.label.batch} y ${hero.label.purity}.`}
          />
        </section>

        <section className={styles.section} id="objetivos" aria-labelledby="objetivos-title">
          <div className={styles.sectionHead}>
            <h2 id="objetivos-title" className={styles.h2}>
              Elegí por objetivo
            </h2>
            <p className={styles.sectionText}>
              Cuatro objetivos, seis productos. Sin categorías inventadas para llenar la grilla.
            </p>
          </div>
          <ul className={styles.goals}>
            {goalSummary.map(({ goal, count }) => (
              <li key={goal}>
                <Link className={styles.goalCard} href="#catalogo">
                  <span className={styles.goalName}>{goalLabel[goal]}</span>
                  <span className={`mono ${styles.goalCount}`}>
                    {String(count).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="catalogo" aria-labelledby="catalogo-title">
          <CatalogShelf />
        </section>

        <section className={styles.section} id="trazabilidad" aria-labelledby="trazabilidad-title">
          <div className={styles.sectionHead}>
            <h2 id="trazabilidad-title" className={styles.h2}>
              Trazabilidad por lote
            </h2>
            <p className={styles.sectionText}>
              Así se ve el análisis de {hero.name}. Cada envase trae el código de su lote y el
              certificado se publica dentro de las 24 horas.
            </p>
          </div>

          <div className={styles.trace}>
            <dl className={styles.traceList}>
              {hero.analysis.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd className="mono">{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.traceAside}>
              <p className={`mono ${styles.batch}`}>{hero.label.batch}</p>
              <p className={styles.traceNote}>
                Pureza declarada {hero.label.purity.toLowerCase()}. El certificado incluye metales
                pesados, microbiológico y contenido real por servicio.
              </p>
              <Link className="btn btnGhost" href={`/producto/${hero.slug}`}>
                Ver el producto completo
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section} id="envios" aria-labelledby="envios-title">
          <div className={styles.sectionHead}>
            <h2 id="envios-title" className={styles.h2}>
              Envíos y devoluciones
            </h2>
          </div>
          <ul className={styles.shipList}>
            <li>
              <h3>Envío gratis</h3>
              <p>Desde $150.000 en todo el país, con transportadora y número de guía.</p>
            </li>
            <li>
              <h3>24 horas</h3>
              <p>Despacho el mismo día en ciudades principales si comprás antes de las 14:00.</p>
            </li>
            <li>
              <h3>30 días</h3>
              <p>Devolución sin preguntas si el envase sigue cerrado.</p>
            </li>
          </ul>
        </section>
      </div>

      <footer className={styles.footer}>
        <div className={`wrap ${styles.footerInner}`}>
          <p className={styles.footerBrand}>NÚCLEO</p>
          <p className={styles.footerNote}>
            Tienda de demostración. No procesa pagos reales ni envía productos.{" "}
            <Link className={styles.footerLink} href="/creditos">
              Créditos de imágenes y modelo 3D
            </Link>
            .
          </p>
        </div>
      </footer>
    </>
  );
}
