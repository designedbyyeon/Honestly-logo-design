// Colour swap shared with the design pages (shared/pager.js) through localStorage:
// base = logo #0D0D0D on #F9F9F9 · inverse = logo #FF4A1A on #0D0D0D.
// The live previews (iframes) hear the change through the `storage` event.
import { useSyncExternalStore } from "react";

export type Theme = "base" | "inverse";
const KEY = "honestly-theme";
const listeners = new Set<() => void>();

const read = (): Theme => (document.documentElement.dataset.theme === "inverse" ? "inverse" : "base");

function apply(t: Theme) {
  if (t === "inverse") document.documentElement.dataset.theme = "inverse";
  else delete document.documentElement.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "inverse" ? "#0D0D0D" : "#F9F9F9");
  listeners.forEach((l) => l());
}

export function setTheme(t: Theme) {
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* private mode: still swap for this page */
  }
  apply(t);
}

// another tab or a design page changed it
window.addEventListener("storage", (e) => {
  if (e.key === KEY) apply(e.newValue === "inverse" ? "inverse" : "base");
});
apply(read());

export function useTheme() {
  const theme = useSyncExternalStore((l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  }, read);
  return { theme, toggle: () => setTheme(theme === "inverse" ? "base" : "inverse") };
}
