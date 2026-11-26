"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import styles from "./site-header.module.css";

const links = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#objetivos", label: "Objetivos" },
  { href: "/#trazabilidad", label: "Trazabilidad" },
  { href: "/#envios", label: "Envíos" },
];

export function SiteHeader() {
  const count = useCart((state) => state.lines.reduce((sum, line) => sum + line.qty, 0));
  const openCart = useCart((state) => state.open);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.brand} href="/">
          <span className={styles.dot} aria-hidden="true" />
          NÚCLEO
        </Link>

        <nav className={styles.nav} aria-label="Principal">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.right}>
          <span className="pill">Demo</span>
          <button type="button" className={styles.cart} onClick={openCart}>
            Carrito
            <span className={`mono ${styles.count}`}>{mounted ? count : 0}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
