// The Product Photo Prompt Formula — make.fun entry.
// Writes one reusable AI image-prompt formula (template + filled example,
// under 120 words) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node.js standard library only; fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "TEMPLATE: Studio e-commerce photo of [PRODUCT: 1-3 words], centered, [BACKGROUND: seamless pure-white sweep], [LIGHTING: softbox 45° left, reflector right, even exposure, soft shadow below], [ANGLE: 3/4, eye-level, fills 75% frame], [LENS: 85mm f/8, tack-sharp, true color], [STYLE: minimal catalog, square 1:1, photorealistic, 4K]. No hands, text, watermark, props, distortion.",
  "EXAMPLE: Studio e-commerce photo of matte sage ceramic mug, handle right, centered, seamless pure-white sweep, softbox 45° left, reflector right, even exposure, soft shadow below, 3/4, eye-level, fills 75% frame, 85mm f/8, tack-sharp, true color, minimal catalog, square 1:1, photorealistic, 4K. No hands, text, watermark, props, distortion.",
  "Swap only [PRODUCT]; all other slots stay fixed.",
].join("\n");

// Gate validation: 1-780 characters, non-whitespace, under 120 words,
// every photographic slot locked in the template.
const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (chars < 1 || chars > 780) throw new Error(`entry length ${chars} outside 1-780`);
if (words >= 120) throw new Error(`entry has ${words} words, must be under 120`);
for (const slot of ["[PRODUCT", "[BACKGROUND", "[LIGHTING", "[ANGLE", "[LENS", "[STYLE", "EXAMPLE:"]) {
  if (!entry.includes(slot)) throw new Error(`missing required slot ${slot}`);
}
// Negative constraints must survive in both template and example.
if (entry.split("No hands, text, watermark, props, distortion.").length !== 3) {
  throw new Error("negative constraints missing from template or example");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${words} words)`);
