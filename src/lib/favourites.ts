"use client";

import { useSyncExternalStore } from "react";

/** Cakes a visitor has hearted, kept in localStorage on their device only. */
const KEY = "smoothncake-favourites";
const EVENT = "snc:favourites";

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Whether a cake is hearted, plus a toggle. Server render: never hearted. */
export function useFavourite(slug: string) {
  const isFav = useSyncExternalStore(
    subscribe,
    () => read().includes(slug),
    () => false,
  );
  const toggle = () => {
    const list = read();
    const next = list.includes(slug)
      ? list.filter((s) => s !== slug)
      : [...list, slug];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  };
  return [isFav, toggle] as const;
}
