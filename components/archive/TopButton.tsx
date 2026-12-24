"use client";
import { useEffect, useRef } from "react";
import { ArrowUpToLine } from "lucide-react";
export function TopButton() {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let y = 0;
    function update() {
      if (!button.current) return;
      const end =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 8;
      if (scrollY < Math.min(innerHeight * 0.7, 500))
        button.current.hidden = true;
      else if (end || scrollY !== y)
        button.current.hidden = !end && scrollY > y;
      y = scrollY;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <button
      ref={button}
      data-top
      hidden
      aria-label="맨 위로"
      onClick={() => {
        document
          .querySelector<HTMLElement>(".person")
          ?.focus({ preventScroll: true });
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }}
    >
      <ArrowUpToLine aria-hidden />
    </button>
  );
}
