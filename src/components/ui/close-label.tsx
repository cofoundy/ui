"use client";

import * as React from "react";

const CloseLabelContext = React.createContext("Close");

/**
 * The name screen readers announce for the built-in X of `Dialog` and `Sheet`.
 * Set it once at the app root, in the language of the page: `<CloseLabelProvider label={t("close")}>`.
 */
export function CloseLabelProvider({ label, children }: { label: string; children: React.ReactNode }) {
  return <CloseLabelContext.Provider value={label}>{children}</CloseLabelContext.Provider>;
}

/** Its own client component so `dialog.tsx` stays importable from a server component. */
export function CloseLabel() {
  return <span className="sr-only">{React.useContext(CloseLabelContext)}</span>;
}
