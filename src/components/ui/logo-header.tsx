import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../utils/cn";
import { Logo, type LogoVariant } from "./logo";

const logoHeaderVariants = cva(
  "cf-logo-header inline-flex items-center gap-2",
  {
    variants: {
      size: {
        sm: "gap-1.5",
        default: "gap-2",
        lg: "gap-3",
        xl: "gap-4",
      },
      layout: {
        horizontal: "flex-row",
        stacked: "flex-col text-center",
      },
    },
    defaultVariants: {
      size: "default",
      layout: "horizontal",
    },
  }
);

type LogoHeaderSize = "sm" | "default" | "lg" | "xl";
type LogoHeaderLayout = "horizontal" | "stacked";

/**
 * Tamaño del wordmark por layout, en valores fijos (los de la escala por defecto de Tailwind:
 * lg 1.125rem, xl 1.25rem, 2xl 1.5rem, 4xl 2.25rem, 5xl 3rem) y como estilo en línea, no como
 * clase `text-*`: así el lockup sale con la misma proporción isologo/wordmark en cualquier app,
 * aunque esa app redefina su escala de texto (cofoundy.dev redefine `--text-xl` a 1.5rem).
 * En el apilado el isologo crece un escalón y el wordmark va con interlineado 1, para que
 * «Cofoundy» quede pegado y centrado bajo los cubos (proporción del logo oficial de la web).
 */
const wordmarkSizes: Record<
  LogoHeaderLayout,
  Record<LogoHeaderSize, Pick<React.CSSProperties, "fontSize" | "lineHeight">>
> = {
  horizontal: {
    sm: { fontSize: "1.125rem", lineHeight: "1.75rem" },
    default: { fontSize: "1.25rem", lineHeight: "1.75rem" },
    lg: { fontSize: "1.5rem", lineHeight: "2rem" },
    xl: { fontSize: "2.25rem", lineHeight: "2.5rem" },
  },
  stacked: {
    sm: { fontSize: "1.125rem", lineHeight: 1 },
    default: { fontSize: "1.5rem", lineHeight: 1 },
    lg: { fontSize: "2.25rem", lineHeight: 1 },
    xl: { fontSize: "3rem", lineHeight: 1 },
  },
};

const isoloSizes: Record<
  LogoHeaderLayout,
  Record<LogoHeaderSize, "sm" | "default" | "lg" | "xl" | "2xl">
> = {
  horizontal: { sm: "sm", default: "default", lg: "lg", xl: "xl" },
  stacked: { sm: "default", default: "lg", lg: "xl", xl: "2xl" },
};

/** Wordmark «Cofoundy»: Space Grotesk Bold (700), tracking -0.02em (igual en web, PDF y BRAND; por qué 700: BRAND/assets/logo/peso-wordmark.md). */
const WORDMARK_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-brand, 'Space Grotesk', sans-serif)",
  fontWeight: 700,
  letterSpacing: "-0.02em",
};

/**
 * Color del wordmark en `variant="color"`: #103D5C, el de la cara principal del isologo (el mismo
 * de los archivos del BRAND, `make-logo.py`). En `mono` y `flat` hereda `currentColor`.
 */
const WORDMARK_COLOR = "#103D5C";

interface LogoHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof logoHeaderVariants> {
  /**
   * Variante del isologo (ver `Logo`): `color` ↔ `*-color` (default) · `mono` ↔ `*-white` ·
   * `flat` ↔ `*-pure-white`. Cuál usar: BRAND/identity.md §02. En `mono` y `flat` el wordmark
   * hereda `currentColor`.
   */
  variant?: LogoVariant;
  /** @deprecated Usa `variant="mono"`. Se mantiene por compatibilidad. */
  mono?: boolean;
  /** @deprecated Usa `<Wordmark />`. */
  wordmarkOnly?: boolean;
  /** @deprecated Usa `<Logo />`. */
  isologoOnly?: boolean;
}

/**
 * Cofoundy Logo Header — isologo + wordmark
 * `layout="horizontal"` (default): cubos a la izquierda, «Cofoundy» a la derecha.
 * `layout="stacked"`: cubos arriba, «Cofoundy» debajo y centrado (logo apilado oficial).
 * Uses Space Grotesk Bold (700) for the wordmark. Tamaño y color del wordmark van en línea:
 * el lockup no depende de la escala de texto ni de los tokens de la app que lo usa.
 */
function LogoHeader({
  className,
  size = "default",
  layout = "horizontal",
  variant,
  mono = false,
  wordmarkOnly = false,
  isologoOnly = false,
  ...props
}: LogoHeaderProps) {
  const sizeKey = size || "default";
  const layoutKey = layout || "horizontal";
  const wordmarkSize = wordmarkSizes[layoutKey][sizeKey];
  const isoloSize = isoloSizes[layoutKey][sizeKey];
  const resolved: LogoVariant = variant ?? (mono ? "mono" : "color");
  const rootClassName = cn(logoHeaderVariants({ size, layout }), className);

  if (isologoOnly) {
    return (
      <div className={rootClassName} data-layout={layoutKey} {...props}>
        <Logo size={isoloSize} variant={resolved} />
      </div>
    );
  }

  return (
    <div className={rootClassName} data-layout={layoutKey} data-variant={resolved} {...props}>
      {!wordmarkOnly && <Logo size={isoloSize} variant={resolved} aria-hidden />}
      <span
        className={cn("cf-wordmark", resolved === "color" ? undefined : "text-current")}
        style={{
          ...WORDMARK_STYLE,
          ...wordmarkSize,
          color: resolved === "color" ? WORDMARK_COLOR : "currentColor",
        }}
      >
        Cofoundy
      </span>
    </div>
  );
}

/**
 * Wordmark suelto («Cofoundy» en Space Grotesk Bold). Es texto: el tamaño va con
 * clases `text-*` (no `h-*`) y el color con `text-*` o `currentColor`.
 */
function Wordmark({
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("text-xl font-bold text-foreground", className)}
      style={{ ...WORDMARK_STYLE, ...style }}
      {...props}
    >
      Cofoundy
    </span>
  );
}

export { LogoHeader, logoHeaderVariants, Wordmark };
