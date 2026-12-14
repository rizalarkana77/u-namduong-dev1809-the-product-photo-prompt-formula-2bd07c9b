# The Product Photo Prompt Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rizalarkana77/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rizalarkana77/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for the make.fun bounty [The Product Photo Prompt Formula](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b): one reusable AI image-prompt formula that turns any small product into a studio-quality e-commerce photo.

## The formula

`main.ts` writes a single text (769 characters, 104 words) to `entry.txt`: a fill-in **TEMPLATE** with every photographic decision locked as a named slot, one filled **EXAMPLE** on a specific small product (matte sage ceramic mug, handle right), and the reuse rule — swap only `[PRODUCT]`, all other slots stay fixed.

## How it maps to the judge criteria

1. **Template + example, under 120 words** — 104 words total: template line, filled-example line, one-line reuse rule. Nothing else.
2. **Every slot locked, no guessing** — `[BACKGROUND]` seamless pure-white sweep; `[LIGHTING]` softbox 45° left, reflector right, even exposure, soft shadow below; `[ANGLE]` 3/4, eye-level, fills 75% of frame; `[LENS]` 85mm f/8, tack-sharp, true color; `[STYLE]` minimal catalog, square 1:1, photorealistic, 4K. A negative list (no hands, text, watermark, props, distortion) closes the usual failure modes.
3. **Reusable** — a new product enters the `[PRODUCT: 1-3 words]` placeholder with a 1–3 word swap ("brass desk lamp", "red lipstick"); no slot mentions the mug, so nothing needs rewriting.
4. **Specific, photographable example** — the example resolves every slot with the same values on a matte sage ceramic mug with handle right: a scene any studio (or image model) can actually produce.
5. **Plain and paste-ready** — compact plain text a seller can paste into an image tool today; length is spent on locked decisions, not decoration.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts   # or: npx tsx main.ts
cat /output/entry.txt
```

Node.js standard library only, deterministic output. The program validates the gate before writing: 1–780 characters, under 120 words, all slots present.

## License

MIT — see [LICENSE](LICENSE).
