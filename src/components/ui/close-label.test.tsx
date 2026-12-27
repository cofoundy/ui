import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CloseLabelProvider } from "./close-label";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import { Sheet, SheetContent, SheetTitle } from "./sheet";

const dialog = (
  <Dialog open>
    <DialogContent aria-describedby={undefined}>
      <DialogTitle>T</DialogTitle>
    </DialogContent>
  </Dialog>
);
const sheet = (
  <Sheet open>
    <SheetContent aria-describedby={undefined}>
      <SheetTitle>T</SheetTitle>
    </SheetContent>
  </Sheet>
);

describe("CloseLabelProvider", () => {
  it.each([["Dialog", dialog], ["Sheet", sheet]])("%s: «Close» by default, the app's label under the provider", (_n, ui) => {
    const { unmount } = render(ui);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    unmount();

    render(<CloseLabelProvider label="Cerrar">{ui}</CloseLabelProvider>);
    expect(screen.getByRole("button", { name: "Cerrar" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });
});
