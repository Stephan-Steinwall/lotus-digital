/**
 * Lights the flat drawings in art/ and saves them to public/scenes/ as WebP.
 * Run `node scripts/render-art.mjs` after changing a drawing.
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const SIZE = 1200;

const mix = (hex, target, amount) => {
  const at = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(at(hex, i) + (at(target, i) - at(hex, i)) * amount).toString(16).padStart(2, "0")).join("");
};

const light = (svg) => {
  const fills = [...new Set([...svg.matchAll(/fill="(#[0-9a-fA-F]{6})"/g)].map((m) => m[1].toUpperCase()))];
  // Every shape is lit from the top left.
  const gradients = fills
    .map((c) => `<linearGradient id="g${c.slice(1)}" x1="0" y1="0" x2="0.75" y2="1"><stop offset="0" stop-color="${mix(c, "#FFFFFF", 0.24)}"/><stop offset="0.45" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#0B2A2A", 0.3)}"/></linearGradient>`)
    .join("");
  const defs = `<defs>${gradients}
    <filter id="lift" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="3" dy="9" stdDeviation="9" flood-color="#06201A" flood-opacity="0.34"/></filter>
    <filter id="near" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="1" dy="2.5" stdDeviation="2" flood-color="#06201A" flood-opacity="0.28"/></filter>
    <radialGradient id="sun" cx="0.22" cy="0.1" r="0.95"><stop offset="0" stop-color="#F2FFD9" stop-opacity="0.2"/><stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stop-color="#06201A" stop-opacity="0"/><stop offset="1" stop-color="#06201A" stop-opacity="0.3"/></linearGradient></defs>`;
  let first = true;
  const body = svg
    .replace(/<svg[^>]*>|<\/svg>/g, "")
    .replace(/<(rect|circle|path|ellipse|polygon)\b([^>]*?)\/>/g, (whole, tag, attrs) => {
      const lit = attrs.replace(/fill="(#[0-9a-fA-F]{6})"/, (_, c) => `fill="url(#g${c.slice(1).toUpperCase()})"`);
      if (first) {
        first = false;
        return `<${tag}${lit}/>`;
      }
      const n = (k) => Number(attrs.match(new RegExp(`\\b${k}="([\\d.]+)"`))?.[1] ?? 0);
      const small = tag === "path" ? false : tag === "rect" ? Math.min(n("width"), n("height")) < 40 : (n("r") || n("rx")) < 24;
      return `<g filter="url(#${small ? "near" : "lift"})"><${tag}${lit}/></g>`;
    });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="${SIZE}" height="${SIZE}">${defs}${body}<rect width="600" height="600" fill="url(#sun)"/><rect width="600" height="600" fill="url(#dusk)"/></svg>`;
};

const names = (await readdir("art")).filter((f) => f.endsWith(".svg"));
await Promise.all(
  names.map(async (file) => {
    const lit = await sharp(Buffer.from(light(await readFile(`art/${file}`, "utf8")))).webp({ quality: 84 }).toBuffer();
    await writeFile(`public/scenes/${file.replace(".svg", ".webp")}`, lit);
    console.log(file, Math.round(lit.length / 1024) + " KB");
  }),
);
