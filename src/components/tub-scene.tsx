"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef, useState, Suspense } from "react";
import * as THREE from "three";
import { createLabelTexture } from "@/lib/label-texture";
import { ModelBoundary, TubModel } from "./tub-model";
import type { LabelSpec } from "@/lib/types";
import styles from "./tub-scene.module.css";

type SceneProps = {
  spec: LabelSpec;
  /** Accessible description of what is rendered. */
  description: string;
  /** True when a real GLB exists at the model slot (checked at build time). */
  modelAvailable?: boolean;
  className?: string;
};

const START_ANGLE = Math.PI;

function Tub({
  spec,
  angle,
  pitch,
  spin,
  paused,
}: {
  spec: LabelSpec;
  angle: React.RefObject<number>;
  pitch: React.RefObject<number>;
  spin: React.RefObject<number>;
  paused: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    return createLabelTexture(spec);
  }, [spec]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (spin.current > 0) {
      angle.current += delta * 3.4;
      spin.current = Math.max(0, spin.current - delta);
    } else if (!paused) {
      angle.current += delta * 0.05;
    }
    group.current.rotation.y = angle.current;
    group.current.rotation.x = pitch.current;
  });

  if (!texture) return null;

  return (
    <group ref={group} rotation={[0, START_ANGLE, 0]} position={[0, 0.05, 0]}>
      {/* body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 0.95, 1.72, 96, 1, false]} />
        <meshStandardMaterial attach="material-0" map={texture} roughness={0.52} metalness={0.18} />
        <meshStandardMaterial attach="material-1" color="#18262c" roughness={0.62} metalness={0.2} />
        <meshStandardMaterial attach="material-2" color="#0a1013" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* lid */}
      <mesh castShadow position={[0, 0.92, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.16, 96, 1, false]} />
        <meshStandardMaterial attach="material-0" color="#1b2a30" roughness={0.45} metalness={0.35} />
        <meshStandardMaterial attach="material-1" color="#22363d" roughness={0.4} metalness={0.4} />
        <meshStandardMaterial attach="material-2" color="#101a1e" roughness={0.7} metalness={0.1} />
      </mesh>

      {/* lid seal */}
      <mesh position={[0, 1.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.62, 0.66, 64]} />
        <meshBasicMaterial color={spec.accent} transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, 1.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 32]} />
        <meshBasicMaterial color={spec.accent} transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

export function TubScene({ spec, description, modelAvailable = false, className }: SceneProps) {
  const angle = useRef(START_ANGLE);
  const pitch = useRef(0.05);
  const spin = useRef(0);
  const drag = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  // The WebGL canvas can only exist on the client; gate it on a mounted flag so the
  // server markup and the first client render stay identical (no hydration mismatch).
  const [mounted, setMounted] = useState(false);

  // A real GLB wins over the procedural tub when it is present; a broken file
  // falls back through ModelBoundary instead of breaking the scene.
  const [hasModel, setHasModel] = useState(modelAvailable);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPaused(query.matches);
    const onChange = (event: MediaQueryListEvent) => setPaused(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const startSpin = useCallback(() => {
    spin.current = 1.75;
  }, []);

  const onKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      angle.current -= 0.3;
      event.preventDefault();
    }
    if (event.key === "ArrowRight") {
      angle.current += 0.3;
      event.preventDefault();
    }
    if (event.key === "ArrowUp") {
      pitch.current = Math.max(-0.35, pitch.current - 0.08);
      event.preventDefault();
    }
    if (event.key === "ArrowDown") {
      pitch.current = Math.min(0.55, pitch.current + 0.08);
      event.preventDefault();
    }
  }, []);

  const onPointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY, active: true };
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    // Rotation accumulates and stays where the pointer left it: no snap back.
    angle.current += (event.clientX - drag.current.x) * 0.009;
    pitch.current = Math.max(
      -0.35,
      Math.min(0.55, pitch.current + (event.clientY - drag.current.y) * 0.004),
    );
    drag.current.x = event.clientX;
    drag.current.y = event.clientY;
  }, []);

  const endDrag = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  return (
    <div className={[styles.wrap, className].filter(Boolean).join(" ")}>
      <div
        className={styles.stage}
        tabIndex={0}
        role="img"
        aria-label={description}
        onKeyDown={onKeyDown}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className={styles.grid} aria-hidden="true" />
        <span className={styles.tag}>
          <i aria-hidden="true" />
          Lote verificado
        </span>
        {mounted ? (
          <Canvas
            className={styles.canvas}
            dpr={[1, 2]}
            camera={{ position: [0, 0.7, 7.1], fov: 30 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.18} />
            <directionalLight position={[-3.4, 4.2, 4.4]} intensity={1.15} color="#e8f7ff" />
            <directionalLight position={[4.2, 0.8, 2.2]} intensity={0.35} color={spec.accent} />

            {/* Procedural studio environment: softboxes reflected on the plastic,
                no HDRI file and no network request. */}
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={3.2}
                position={[-3.2, 3, 2.4]}
                scale={[7, 6, 1]}
                color="#eaf7ff"
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                position={[4, 1.2, 1.4]}
                scale={[3, 7, 1]}
                color={spec.accent}
              />
              <Lightformer
                form="ring"
                intensity={2.2}
                position={[0, 4.2, -1.6]}
                scale={2.4}
                color="#ffffff"
              />
              <Lightformer
                form="rect"
                intensity={0.8}
                position={[0, -2.6, -2.6]}
                scale={[9, 3, 1]}
                color="#57e6ff"
              />
            </Environment>

            {!hasModel && (
              <Tub spec={spec} angle={angle} pitch={pitch} spin={spin} paused={paused || hovering} />
            )}

            {hasModel && (
              <Suspense fallback={null}>
                <ModelBoundary onError={() => setHasModel(false)}>
                  <TubModel
                    angle={angle}
                    pitch={pitch}
                    spin={spin}
                    paused={paused || hovering}
                  />
                </ModelBoundary>
              </Suspense>
            )}
            <ContactShadows
              position={[0, -1.28, 0]}
              opacity={0.6}
              scale={8}
              blur={2.8}
              far={3}
              resolution={256}
              color="#000000"
            />
          </Canvas>
        ) : (
          <div className={styles.placeholder} aria-hidden="true" />
        )}
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.spin} onClick={startSpin}>
          Girar · 360°
        </button>
        <p className={styles.hint}>
          Arrastrá para girar libremente · flechas ← → ↑ ↓ con el foco puesto
        </p>
      </div>
    </div>
  );
}
