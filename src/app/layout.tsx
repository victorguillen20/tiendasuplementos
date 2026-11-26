import type { Metadata } from "next";
import { CartDrawer } from "@/components/cart-drawer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "NÚCLEO — Suplementos con dosis declaradas",
  description:
    "Seis productos con gramaje y análisis por lote a la vista. Sin blends propietarios, sin dosis escondidas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <CartDrawer />
      </body>
    </html>
  );
}
