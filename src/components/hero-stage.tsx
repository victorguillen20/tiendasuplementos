"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { LabelSpec } from "@/lib/types";
import { PackshotStage } from "./packshot-stage";
import styles from "./hero-stage.module.css";

// The WebGL scene is downloaded only when someone asks for the 3D view, so the
// default page ships without three.js.
const TubScene = dynamic(() => import("./tub-scene").then((mod) => mod.TubScene), {
  ssr: false,
  loading: () => <div className={styles.loading}>Cargando la vista 3D…</div>,
});

type Props = {
  spec: LabelSpec;
  photo: string;
  photoAlt: string;
  /** Accessible description, shared by both views. */
  description: string;
  modelAvailable?: boolean;
  className?: string;
};

/**
 * The hero shows the real packshot by default. The generated 3D view stays one
 * click away, and becomes the default consideration as soon as a real GLB is
 * dropped into the model slot.
 */
export function HeroStage({ spec, photo, photoAlt, description, modelAvailable, className }: Props) {
  const [mode, setMode] = useState<"foto" | "3d">("foto");
  const wrap = [styles.wrap, className].filter(Boolean).join(" ");

  return (
    <div className={wrap}>
      <div className={styles.switch} role="group" aria-label="Vista del envase">
        <button
          type="button"
          className={styles.option}
          aria-pressed={mode === "foto"}
          onClick={() => setMode("foto")}
        >
          Foto
        </button>
        <button
          type="button"
          className={styles.option}
          aria-pressed={mode === "3d"}
          onClick={() => setMode("3d")}
        >
          3D
        </button>
      </div>

      {mode === "foto" ? (
        <PackshotStage src={photo} alt={photoAlt} description={description} accent={spec.accent} />
      ) : (
        <TubScene spec={spec} description={description} modelAvailable={modelAvailable} />
      )}
    </div>
  );
}
