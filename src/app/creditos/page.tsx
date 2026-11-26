import type { Metadata } from "next";
import Link from "next/link";
import { modelCredit, photoCredits, type PhotoCredit } from "@/lib/credits";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Créditos y licencias — NÚCLEO",
  description:
    "Procedencia y licencias de las fotografías de producto y del modelo 3D que usa esta demostración.",
};

const brandPhotos = photoCredits.filter((credit) => credit.kind === "brand");
const freePhotos = photoCredits.filter((credit) => credit.kind === "openfoodfacts");

function PhotoCard({ credit }: { credit: PhotoCredit }) {
  return (
    <li className={styles.card}>
      <img className={styles.thumb} src={credit.image} alt="" loading="lazy" />
      <div className={styles.cardBody}>
        <p className={styles.brand}>{credit.brand}</p>
        <p className={styles.product}>{credit.productName}</p>
        <p className={styles.meta}>
          <a href={credit.sourceUrl} rel="noopener noreferrer" target="_blank">
            {credit.sourceLabel}
          </a>
          {credit.licenseUrl ? (
            <>
              {" · "}
              <a href={credit.licenseUrl} rel="license noopener noreferrer" target="_blank">
                {credit.license}
              </a>
            </>
          ) : (
            <> · {credit.license}</>
          )}
        </p>
      </div>
    </li>
  );
}

export default function CreditosPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <p className="eyebrow">Atribución</p>
      <h1 className={styles.title}>Créditos y licencias</h1>
      <p className={styles.lede}>
        NÚCLEO es una tienda de demostración: la marca, los precios y los análisis de laboratorio
        son ficticios. Las imágenes de producto y el modelo 3D sí son de terceros, y se detallan
        abajo con su procedencia y su licencia.
      </p>

      <section className={styles.section} aria-labelledby="marca-title">
        <h2 id="marca-title" className={styles.h2}>
          Packshots de marca
        </h2>
        <div className={styles.warning}>
          <p>
            Estas son imágenes oficiales de <strong>Dragon Pharma</strong>, con copyright de su
            titular y su marca registrada. Se usan acá <strong>solo como referencia visual</strong>{" "}
            dentro de una demo no comercial: NÚCLEO no está afiliada a Dragon Pharma, no revende sus
            productos y no afirma que sean propios.
          </p>
          <p>
            Para publicar una tienda con estas imágenes hace falta autorización escrita del titular
            o ser distribuidor autorizado. Si no la tenés, hay que reemplazarlas por packshots
            propios antes de salir a producción.
          </p>
        </div>
        <ul className={styles.grid}>
          {brandPhotos.map((credit) => (
            <PhotoCard key={credit.slug} credit={credit} />
          ))}
        </ul>
      </section>

      {freePhotos.length > 0 && (
        <section className={styles.section} aria-labelledby="fotos-title">
          <h2 id="fotos-title" className={styles.h2}>
            Fotografías libres
          </h2>
          <p className={styles.note}>
            Provienen de{" "}
            <a href="https://world.openfoodfacts.org" rel="noopener noreferrer" target="_blank">
              Open Food Facts
            </a>{" "}
            y se publican bajo{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              rel="license noopener noreferrer"
              target="_blank"
            >
              CC BY-SA 4.0
            </a>
            : requieren atribución, y cualquier versión modificada debe publicarse con la misma
            licencia.
          </p>
          <ul className={styles.grid}>
            {freePhotos.map((credit) => (
              <PhotoCard key={credit.slug} credit={credit} />
            ))}
          </ul>
        </section>
      )}

      <section className={styles.section} aria-labelledby="modelo-title">
        <h2 id="modelo-title" className={styles.h2}>
          Modelo 3D
        </h2>
        <p className={styles.note}>
          El envase que gira en la portada se genera en el navegador. El espacio para un modelo real
          está preparado en <code className="mono">{modelCredit.slot}</code>; cuando ese archivo
          existe, reemplaza al envase generado.
        </p>
        <div className={styles.modelCard}>
          <p className={styles.product}>{modelCredit.title}</p>
          <p className={styles.brand}>por {modelCredit.author}</p>
          <p className={styles.meta}>
            <a href={modelCredit.sourceUrl} rel="noopener noreferrer" target="_blank">
              Modelo en Sketchfab
            </a>
            {" · "}
            <a href={modelCredit.licenseUrl} rel="license noopener noreferrer" target="_blank">
              {modelCredit.license}
            </a>
          </p>
        </div>
      </section>

      <p className={styles.back}>
        <Link href="/">← Volver a la tienda</Link>
      </p>
    </div>
  );
}
