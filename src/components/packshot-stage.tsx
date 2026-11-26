"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./packshot-stage.module.css";

type Props = {
  src: string;
  alt: string;
  /** Accessible description of the whole stage. */
  description: string;
  accent: string;
};

const MAX_TILT = 13;
const MAX_LIFT = 9;

export function PackshotStage({ src, alt, description, accent }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Pointer parallax: the card leans toward the cursor, then settles back.
  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    let raf = 0;
    const current = { x: 0, y: 0 };

    const tick = () => {
      const dx = target.current.x - current.x;
      const dy = target.current.y - current.y;
      current.x += dx * 0.12;
      current.y += dy * 0.12;
      if (frame.current) {
        frame.current.style.transform = `rotateX(${(-current.y * MAX_TILT).toFixed(2)}deg) rotateY(${(
          current.x * MAX_TILT
        ).toFixed(2)}deg) translateZ(${(Math.abs(current.x) * 8).toFixed(1)}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      target.current = {
        x: ((event.clientX - box.left) / box.width - 0.5) * 2,
        y: ((event.clientY - box.top) / box.height - 0.5) * 2,
      };
    };
    const onLeave = () => {
      target.current = { x: 0, y: 0 };
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const nudge = useCallback((axis: "x" | "y", delta: number) => {
    target.current = { ...target.current, [axis]: Math.max(-1, Math.min(1, target.current[axis] + delta)) };
  }, []);

  return (
    <div
      ref={stage}
      className={styles.stage}
      tabIndex={0}
      role="img"
      aria-label={description}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { nudge("x", -0.25); event.preventDefault(); }
        if (event.key === "ArrowRight") { nudge("x", 0.25); event.preventDefault(); }
        if (event.key === "ArrowUp") { nudge("y", -0.25); event.preventDefault(); }
        if (event.key === "ArrowDown") { nudge("y", 0.25); event.preventDefault(); }
      }}
    >
      <div className={styles.grid} aria-hidden="true" />
      <span className={styles.tag}>
        <i aria-hidden="true" style={{ background: accent }} />
        Lote verificado
      </span>

      <div className={styles.light} aria-hidden="true" style={{ background: accent }} />

      <div className={styles.scene}>
        <div ref={frame} className={`${styles.card} ${reduced ? "" : styles.float}`}>
          <img className={styles.photo} src={src} alt={alt} draggable={false} />
        </div>
        <div className={styles.shadow} aria-hidden="true" />
      </div>

      <p className={styles.hint}>Mové el puntero sobre el envase · flechas con el foco puesto</p>
    </div>
  );
}
