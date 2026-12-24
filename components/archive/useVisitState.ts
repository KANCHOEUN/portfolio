"use client";
import { useLayoutEffect, useState } from "react";

// The router may replace history.state when Back crosses a page reload.
// Keep choices per navigation entry, never per project or across browser tabs.
function visitKey() {
  const navigation = (
    window as Window & { navigation?: { currentEntry?: { key: string } } }
  ).navigation;
  const key = navigation?.currentEntry?.key;
  return key ? "archive:" + key : null;
}
function choices() {
  const id = visitKey();
  try {
    if (id) return JSON.parse(sessionStorage.getItem(id) ?? "{}");
  } catch {
    /* Storage can be disabled in private browsing. */
  }
  const entry = history.state?.archive;
  return entry?.url === location.href ? entry.values : {};
}
export function useVisitState<T>(
  key: string,
  initial: T,
): [T, (next: T) => void] {
  const [value, setValue] = useState(initial);
  useLayoutEffect(() => {
    const values = choices();
    if (values && Object.hasOwn(values, key)) setValue(values[key]);
  }, [key]);
  function update(next: T) {
    setValue(next);
    const id = visitKey();
    const values = { ...choices(), [key]: next };
    try {
      if (id) {
        sessionStorage.setItem(id, JSON.stringify(values));
        return;
      }
    } catch {
      /* Fall back to history when storage is unavailable. */
    }
    history.replaceState(
      { ...history.state, archive: { url: location.href, values } },
      "",
    );
  }
  return [value, update];
}
