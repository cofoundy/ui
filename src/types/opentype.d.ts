// Tipos mínimos de opentype.js (sin @types en el repo) para scripts/gen-identity-lockups.ts.
declare module "opentype.js" {
  interface RenderOptions {
    kerning?: boolean;
    letterSpacing?: number;
  }
  export interface Path {
    toPathData(decimalPlaces?: number): string;
  }
  export interface Font {
    getPath(text: string, x: number, y: number, fontSize: number, options?: RenderOptions): Path;
    getAdvanceWidth(text: string, fontSize: number, options?: RenderOptions): number;
  }
  const opentype: { parse(buffer: ArrayBuffer): Font };
  export default opentype;
}
