import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LogoHeader } from "../../components/ui/logo-header";

describe("LogoHeader", () => {
  it("es horizontal por defecto (API sin cambios)", () => {
    const { container } = render(<LogoHeader />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.layout).toBe("horizontal");
    expect(root.className).toContain("flex-row");
    expect(root.className).not.toContain("flex-col");
    expect(screen.getByText("Cofoundy")).toBeTruthy();
    // el isologo es decorativo junto al wordmark
    expect(root.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("apila isologo arriba y wordmark debajo con layout='stacked'", () => {
    const { container } = render(<LogoHeader layout="stacked" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.layout).toBe("stacked");
    expect(root.className).toContain("flex-col");
    // orden: primero el svg del isologo, luego el wordmark
    expect(root.children[0].tagName.toLowerCase()).toBe("svg");
    expect(root.children[1].textContent).toBe("Cofoundy");
    // en apilado el isologo sube un escalón (default → lg = w-16)
    expect(root.children[0].getAttribute("class")).toContain("w-16");
  });

  it("respeta isologoOnly en apilado", () => {
    const { container } = render(<LogoHeader layout="stacked" isologoOnly />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.children).toHaveLength(1);
    expect(root.children[0].tagName.toLowerCase()).toBe("svg");
  });

  it("mono (deprecado) equivale a variant='mono' y deja el wordmark en currentColor", () => {
    const { container } = render(<LogoHeader mono />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.variant).toBe("mono");
    expect(root.querySelector("span")?.className).toContain("text-current");
  });

  it("variant='flat' usa el isologo plano", () => {
    const { container } = render(<LogoHeader variant="flat" layout="stacked" />);
    expect(container.querySelector("svg")?.dataset.variant).toBe("flat");
  });

  it("el wordmark lleva tamaño, peso y color en línea: no depende de la escala de texto de la app", () => {
    const { container } = render(<LogoHeader size="sm" />);
    const word = container.querySelector("span") as HTMLElement;
    expect(word.style.fontSize).toBe("1.125rem");
    expect(word.style.fontWeight).toBe("700");
    expect(word.style.letterSpacing).toBe("-0.02em");
    // color = cara principal del isologo, igual que los archivos del BRAND (make-logo.py)
    expect(word.style.color).toBe("rgb(16, 61, 92)");
    // sin clases text-* de tamaño que la app pueda redefinir
    expect(word.className).not.toMatch(/\btext-(lg|xl|2xl|4xl|5xl)\b/);
  });

  it("en mono y flat el wordmark hereda currentColor", () => {
    const { container } = render(<LogoHeader variant="flat" />);
    expect((container.querySelector("span") as HTMLElement).style.color).toBe("currentcolor");
  });

  it("el apilado usa interlineado 1", () => {
    const { container } = render(<LogoHeader layout="stacked" size="xl" />);
    const word = container.querySelector("span") as HTMLElement;
    expect(word.style.fontSize).toBe("3rem");
    expect(word.style.lineHeight).toBe("1");
  });
});
