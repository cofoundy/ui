/**
 * Lockup de cada aplicación de Cofoundy Identity (id.cofoundy.dev): isologo + «Cofoundy Identity»
 * + el nombre de la app. Una sola plantilla; el nombre es la variable (src/assets/brand/identity/apps.json).
 * Escribe un SVG por app, solo con trazos (sin fuentes), en src/assets/brand/identity/<slug>.svg.
 * El deploy los publica en https://ui.cofoundy.dev/brand/identity/<slug>.svg y Casdoor los usa como `logo`.
 *
 *   npm run gen:lockups        # regenera
 *   npm run verify:lockups     # CI: falla si un SVG no coincide con la lista o un nombre no cabe
 *
 * Cambiar el diseño = editar LAYOUT/INK aquí y regenerar: todas las apps cambian a la vez, sin tocar Casdoor.
 */
import { readFileSync, readdirSync, writeFileSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import opentype, { type Font } from "opentype.js";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "src/assets/brand/identity");
const LIST = resolve(OUT, "apps.json");
const ISOLOGO = resolve(ROOT, "src/assets/brand/Isologo.svg");
const TOKENS = resolve(ROOT, "src/styles/index.css");

/** Medidas en unidades del viewBox (alto total 240, como el lockup PNG anterior). */
export const LAYOUT = {
  height: 240,
  isologo: 240, // lado del isologo (es cuadrado)
  gap: 40, // isologo → texto
  line1: { size: 64, baseline: 74 }, // «Cofoundy Identity», la marca común
  line2: { size: 96, baseline: 198 }, // nombre de la app: lo que distingue una tarjeta de otra
  oneLine: { size: 88, baseline: 152 }, // sin nombre: «Cofoundy Identity» solo, centrado en el isologo
  tracking: -0.02, // em, igual que el Wordmark (logo-header.tsx)
  padRight: 8,
  maxRatio: 6, // ancho/alto: más ancho se vuelve ilegible a 250 px (login) y se corta en la tarjeta de /apps
};

/** Tintas: el azul de «Identity» es el token --cf-primary; las otras salen de las caras del isologo. */
function ink() {
  const iso = readFileSync(ISOLOGO, "utf8");
  const css = readFileSync(TOKENS, "utf8");
  const primary = css.match(/--cf-primary:\s*(#[0-9A-Fa-f]{6})/)?.[1];
  const need = (hex: string) => {
    if (!iso.includes(`fill="${hex}"`)) throw new Error(`${hex} ya no es una cara de Isologo.svg: actualiza INK`);
    return hex;
  };
  if (!primary) throw new Error("no encontré --cf-primary en src/styles/index.css");
  return { cofoundy: need("#103D5C"), identity: primary, app: need("#103D5C") };
}

const font600 = opentype.parse(toArrayBuffer(readFileSync(resolve(ROOT, "scripts/fonts/space-grotesk-latin-600-normal.woff"))));
/** «Cofoundy» va en 700, el peso del wordmark del logo (handbook BRAND/assets/logo/peso-wordmark.md). */
const font700 = opentype.parse(toArrayBuffer(readFileSync(resolve(ROOT, "scripts/fonts/space-grotesk-latin-700-normal.woff"))));

function toArrayBuffer(b: Buffer): ArrayBuffer {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
}

function text(font: Font, s: string, x: number, y: number, size: number, fill: string, cls = "") {
  const opts = { letterSpacing: LAYOUT.tracking };
  const d = font.getPath(s, x, y, size, opts).toPathData(2);
  const width = font.getAdvanceWidth(s, size, opts);
  const klass = cls ? ` class="${cls}"` : "";
  return { svg: `<path${klass} fill="${fill}" d="${d}"/>`, width };
}

/** El login de Casdoor pone fondo oscuro con prefers-color-scheme: dark; la tinta navy se aclara ahí. */
const DARK = `<style>@media (prefers-color-scheme: dark){.ink{fill:#F5F7FA}}</style>`;

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function isologoInner(): string {
  const iso = readFileSync(ISOLOGO, "utf8");
  const inner = iso.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").trim();
  const scale = LAYOUT.isologo / 701;
  return `<g transform="scale(${scale.toFixed(6)})">${inner}</g>`;
}

export function renderLockup(name: string): string {
  const c = ink();
  const x = LAYOUT.isologo + LAYOUT.gap;
  const l1 = name ? LAYOUT.line1 : LAYOUT.oneLine;
  const a = text(font700, "Cofoundy", x, l1.baseline, l1.size, c.cofoundy, "ink");
  const space = font600.getAdvanceWidth(" ", l1.size);
  const b = text(font600, "Identity", x + a.width + space, l1.baseline, l1.size, c.identity);
  const parts = [a.svg, b.svg];
  let textWidth = a.width + space + b.width;
  if (name) {
    const n = text(font600, name, x, LAYOUT.line2.baseline, LAYOUT.line2.size, c.app, "ink");
    parts.push(n.svg);
    textWidth = Math.max(textWidth, n.width);
  }
  const width = Math.ceil(x + textWidth + LAYOUT.padRight);
  const label = esc(name ? `Cofoundy Identity · ${name}` : "Cofoundy Identity");
  return [
    `<!-- generado por scripts/gen-identity-lockups.ts desde apps.json: no editar a mano -->`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${LAYOUT.height}" width="${width}" height="${LAYOUT.height}" role="img" aria-label="${label}">`,
    `<title>${label}</title>`,
    DARK,
    isologoInner(),
    ...parts,
    `</svg>`,
    "",
  ].join("\n");
}

export function readApps(): Record<string, string> {
  const apps = JSON.parse(readFileSync(LIST, "utf8")).apps as Record<string, string>;
  for (const slug of Object.keys(apps)) {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`slug inválido: «${slug}» (solo a-z, 0-9 y guiones: va en la URL)`);
  }
  return apps;
}

function main() {
  const check = process.argv.includes("--check");
  const apps = readApps();
  const problems: string[] = [];
  const expected = new Set<string>();
  for (const [slug, name] of Object.entries(apps)) {
    const svg = renderLockup(name);
    const w = Number(svg.match(/viewBox="0 0 (\d+) /)?.[1]);
    if (w / LAYOUT.height > LAYOUT.maxRatio) {
      problems.push(`«${name}» no cabe (${(w / LAYOUT.height).toFixed(1)}:1 > ${LAYOUT.maxRatio}:1): acórtalo`);
      continue;
    }
    const file = resolve(OUT, `${slug}.svg`);
    expected.add(`${slug}.svg`);
    if (check) {
      let current = "";
      try {
        current = readFileSync(file, "utf8");
      } catch {
        /* falta */
      }
      if (current !== svg) problems.push(`${slug}.svg no coincide con apps.json: corre npm run gen:lockups`);
    } else {
      writeFileSync(file, svg);
    }
  }
  for (const f of readdirSync(OUT).filter((f) => f.endsWith(".svg") && !expected.has(f))) {
    if (check) problems.push(`${f} sobra (no está en apps.json)`);
    else unlinkSync(resolve(OUT, f));
  }
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`${check ? "ok" : "escritos"}: ${expected.size} lockups en src/assets/brand/identity/`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
