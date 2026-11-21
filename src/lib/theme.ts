"use client";
import { useSyncExternalStore } from "react";
import { STORAGE_KEY } from "./themeScript";

export type Theme = "light" | "dark";


function read(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

// The <html data-theme> attribute is the single source of truth, so every
// toggle (nav, command menu, OS change) notifies every subscriber.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

export function toggleTheme() {
  const next: Theme = read() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode / blocked storage: theme still applies for this visit */
  }
}
