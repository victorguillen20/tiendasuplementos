import * as THREE from "three";
import type { LabelSpec } from "./types";

const W = 2048;
const H = 1024;

/**
 * Draws the tub label into an offscreen canvas and returns it as a texture.
 * The label is laid out with its content centred, so the seam sits behind the
 * tub; `CylinderGeometry` maps u = 0..1 around the full circumference.
 */
export function createLabelTexture(spec: LabelSpec): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const base = ctx.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, "#101a1c");
    base.addColorStop(0.55, "#0a0f11");
    base.addColorStop(1, "#0e1618");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = spec.accent;
    ctx.fillRect(0, 0, W, 18);
    ctx.fillRect(0, H - 30, W, 30);

    ctx.textAlign = "center";
    ctx.fillStyle = "#eef2f4";
    ctx.font = "600 104px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText(spec.brand, W / 2, 250);

    ctx.fillStyle = "#57e6ff";
    ctx.font = "600 34px ui-monospace, Menlo, monospace";
    ctx.fillText("L A B O R A T O R I O   D E   F Ó R M U L A S", W / 2, 320);

    ctx.fillStyle = "#eef2f4";
    ctx.font = "600 74px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText(spec.line1, W / 2, 508);
    ctx.fillText(spec.line2, W / 2, 596);

    ctx.strokeStyle = "rgba(238,242,244,.18)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(600, 664);
    ctx.lineTo(W - 600, 664);
    ctx.stroke();

    ctx.fillStyle = "#a4b0b6";
    ctx.font = "400 40px ui-monospace, Menlo, monospace";
    ctx.fillText(spec.meta, W / 2, 752);

    ctx.textAlign = "left";
    ctx.fillStyle = "#8a969d";
    ctx.font = "400 34px ui-monospace, Menlo, monospace";
    ctx.fillText(spec.batch, 700, 910);

    ctx.textAlign = "right";
    ctx.fillText(spec.purity, W - 700, 910);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
