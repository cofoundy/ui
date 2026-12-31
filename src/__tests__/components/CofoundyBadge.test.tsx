import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { CofoundyBadge } from "../../components/ui/cofoundy-badge";

describe("CofoundyBadge", () => {
  it.each(["professional", "shimmer", "friendly"] as const)(
    "%s usa un único isologo decorativo y sigue el tema más cercano",
    async (variant) => {
      const badge = (theme: "light" | "dark") => (
        <div data-theme="dark">
          <footer data-theme={theme}>
            <CofoundyBadge variant={variant} prefix="Por" />
          </footer>
        </div>
      );
      const { getByRole, rerender } = render(badge("dark"));
      const link = getByRole("link", { name: "Por Cofoundy" });
      expect(link.querySelectorAll('svg[data-slot="logo"]')).toHaveLength(1);
      const flat = link.querySelector('svg[data-variant="flat"]');
      expect(flat).toHaveAttribute("aria-hidden", "true");
      expect(flat).toHaveClass("text-white");

      rerender(badge("light"));
      await waitFor(() =>
        expect(link.querySelector('svg[data-variant="color"]')).toBeInTheDocument()
      );
    }
  );

  it("tone tiene prioridad sobre el tema", () => {
    const { container, rerender } = render(<CofoundyBadge tone="dark" data-theme="light" />);
    expect(container.querySelector('svg[data-variant="flat"]')).toBeInTheDocument();

    rerender(<CofoundyBadge tone="light" data-theme="dark" />);
    expect(container.querySelector('svg[data-variant="color"]')).toBeInTheDocument();
  });

  it("sin tema conserva el isologo a color", () => {
    const { container } = render(<CofoundyBadge />);
    expect(container.querySelector('svg[data-variant="color"]')).toBeInTheDocument();
  });

  it("pill conserva su isologo plano incluso en claro", () => {
    const { container } = render(<CofoundyBadge variant="pill" data-theme="light" />);
    expect(container.querySelector('svg[data-variant="flat"]')).toBeInTheDocument();
  });
});
