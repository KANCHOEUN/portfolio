"use client";
import { useLayoutEffect } from "react";
export function SectionTarget() {
  useLayoutEffect(() => {
    const heading = document.getElementById("implementation");
    heading?.closest("section")?.scrollIntoView();
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }, []);
  return null;
}
