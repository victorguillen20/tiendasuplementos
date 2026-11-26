import { existsSync } from "node:fs";
import path from "node:path";
import { modelCredit } from "./credits";

/**
 * Build-time check for the optional GLB. Dropping the file into `public/models/`
 * and rebuilding swaps the procedural tub for the real model, without a runtime
 * probe that would 404 in the browser console while the file is absent.
 */
export function isTubModelAvailable(): boolean {
  const relative = modelCredit.slot.replace(/^\//, "");
  return existsSync(path.join(process.cwd(), "public", relative));
}
