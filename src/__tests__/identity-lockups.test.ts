import { describe, expect, it } from "vitest";
import { LAYOUT, readApps, renderLockup } from "../../scripts/gen-identity-lockups";

const ratio = (svg: string) => Number(svg.match(/viewBox="0 0 (\d+) /)?.[1]) / LAYOUT.height;

describe("lockups de Cofoundy Identity", () => {
  it("cada app de la lista cabe y lleva su nombre como texto accesible", () => {
    for (const [, name] of Object.entries(readApps())) {
      const svg = renderLockup(name);
      expect(ratio(svg)).toBeLessThanOrEqual(LAYOUT.maxRatio);
      expect(svg).toContain(name ? `Cofoundy Identity · ${name}` : "Cofoundy Identity");
      expect(svg).not.toMatch(/<text|font-family/); // solo trazos: se ve igual sin la fuente instalada
    }
  });

  it("un nombre de 80 caracteres no cabe (el generador lo rechaza)", () => {
    expect(ratio(renderLockup("x".repeat(80)))).toBeGreaterThan(LAYOUT.maxRatio);
  });

  it("sin nombre: solo «Cofoundy Identity», sin segunda línea", () => {
    const svg = renderLockup("");
    expect(svg).toContain('aria-label="Cofoundy Identity"');
    expect(svg.split("\n").filter((l) => l.startsWith("<path fill=")).length).toBe(2); // «Cofoundy» + «Identity»
  });
});
