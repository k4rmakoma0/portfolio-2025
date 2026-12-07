import { createContext, useContext } from "react";

export const PortfolioContext = createContext({
  openCommandPalette: () => {},
  copyEmail: () => {},
  downloadCV: () => {},
  emailCopied: false,
  emailAddress: "hello@alananaya.dev",
  shortcutLabel: "⌘K",
});

export function usePortfolioActions() {
  return useContext(PortfolioContext);
}
