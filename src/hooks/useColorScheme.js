import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "color-scheme";

function readStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getSystemScheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function syncMetaTag(storedValue) {
  if (typeof document === "undefined") return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", storedValue ?? "light dark");
  }
}

export function useColorScheme() {
  const [stored, setStored] = useState(readStoredScheme);
  const [system, setSystem] = useState(getSystemScheme);

  useEffect(() => {
    syncMetaTag(stored);
  }, [stored]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (e) => {
      setSystem(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handleMediaChange);

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        const next = readStoredScheme();
        setStored(next);
        syncMetaTag(next);
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      mq.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const resolved = stored ?? system;
  const preference = stored ?? "system";

  const setScheme = useCallback((mode) => {
    const next = mode === "light" || mode === "dark" ? mode : null;
    try {
      if (next) {
        localStorage.setItem(STORAGE_KEY, next);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Still apply in-memory & meta tag even if storage is blocked
    }
    setStored(next);
    syncMetaTag(next);
  }, []);

  // Two-state toggle: flip opposite of currently rendered scheme;
  // revert to system (remove stored override) when target matches system.
  const toggleTwoState = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentRendered = stored ?? currentSystem;
    const target = currentRendered === "dark" ? "light" : "dark";
    if (target === currentSystem) {
      setScheme("system");
    } else {
      setScheme(target);
    }
  }, [stored, setScheme]);

  return {
    preference,
    resolved,
    system,
    setScheme,
    toggleTwoState,
  };
}
