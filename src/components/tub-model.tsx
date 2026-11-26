"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Component, useRef, type ReactNode } from "react";
import type * as THREE from "three";
import { modelCredit } from "@/lib/credits";

type RotationProps = {
  angle: React.RefObject<number>;
  pitch: React.RefObject<number>;
  spin: React.RefObject<number>;
  paused: boolean;
};

/**
 * Renders a real GLB dropped at `modelCredit.slot` and reuses the same rotation
 * refs as the procedural tub, so dragging, keyboard and the 360° button keep
 * working identically. Scale and vertical offset are the two knobs a new model
 * usually needs; adjust them here once the file is in place.
 */
export function TubModel({
  angle,
  pitch,
  spin,
  paused,
  scale = 1,
  positionY = -0.9,
}: RotationProps & { scale?: number; positionY?: number }) {
  const { scene } = useGLTF(modelCredit.slot);
  const group = useRef<THREE.Object3D>(null);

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

  return (
    <primitive
      ref={group}
      object={scene}
      scale={scale}
      position={[0, positionY, 0]}
      dispose={null}
    />
  );
}

type BoundaryState = { failed: boolean };

/** Keeps a broken or missing GLB from taking the whole hero down. */
export class ModelBoundary extends Component<
  { children: ReactNode; onError: () => void },
  BoundaryState
> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
