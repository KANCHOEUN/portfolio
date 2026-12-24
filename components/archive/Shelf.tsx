"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpToLine } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Item = {
  title: string;
  dates: string;
  home: string;
  field: string;
  tech: string;
  href: string;
  width: number;
  career: boolean;
  art: React.ReactNode;
};
const pad = (n: number) => String(n).padStart(2, "0");
export function Shelf({ items }: { items: Item[] }) {
  const last = items.length - 1;
  const [index, setIndex] = useState(last);
  const [hint, setHint] = useState(true);
  const data = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const choose = useRef<(i: number) => void>(() => {});
  const router = useRouter();
  useLayoutEffect(() => {
    const shelf = row.current!;
    const stage = shelf.closest<HTMLElement>(".stage")!;
    const wrap = stage.parentElement!;
    let current = last,
      spacing = 0,
      offset = 0;
    function select(i: number) {
      if (current === i) return;
      if (i !== last) setHint(false);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        data.current?.animate(
          [
            {
              opacity: 0.4,
              transform: "translateY(" + (current > i ? 8 : -8) + "px)",
            },
            { opacity: 1, transform: "none" },
          ],
          { duration: 240, easing: "ease-out" },
        );
      current = i;
      setIndex(i);
    }
    function scroll() {
      const step = Math.round((scrollY - offset) / spacing);
      select(last - Math.max(0, Math.min(last, step)));
    }
    function measure() {
      const pos = spacing ? (scrollY - offset) / spacing : 0;
      spacing = Math.round(Math.min(330, Math.max(192, innerHeight * 0.34)));
      offset = Math.max(0, stage.offsetHeight - innerHeight);
      stage.style.top = -offset + "px";
      wrap.style.setProperty("--distance", last * spacing + "px");
      if (pos > 0) window.scrollTo(0, offset + pos * spacing);
      scroll();
    }
    choose.current = (i) => {
      if (i < 0 || i > last) return;
      select(i);
      window.scrollTo(0, i === last ? 0 : offset + (last - i) * spacing);
    };
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (offset > 0 && ["ArrowDown", "ArrowUp"].includes(e.key)) return;
      const keys: Record<string, number> = {
        ArrowLeft: current - 1,
        ArrowRight: current + 1,
        ArrowDown: current - 1,
        ArrowUp: current + 1,
        Home: last,
        End: 0,
      };
      if (!Object.hasOwn(keys, e.key)) return;
      e.preventDefault();
      choose.current(keys[e.key]);
      if (shelf.contains(document.activeElement))
        shelf
          .querySelectorAll("button")
          [current].focus({ preventScroll: true });
    }
    measure();
    const saved = history.state?.shelfIndex;
    if (Number.isInteger(saved)) choose.current(saved);
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("keydown", key);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("keydown", key);
    };
  }, [last]);
  const book = items[index];
  function remember() {
    history.replaceState({ ...history.state, shelfIndex: index }, "");
  }
  return (
    <>
      <section className="display" aria-label="프로젝트">
        <div
          className="books ready"
          ref={row}
          role="group"
          aria-label="프로젝트 선택"
        >
          {items.map((b, i) => (
            <button
              key={b.href}
              style={{ "--w": b.width } as React.CSSProperties}
              className={i === index ? "book chosen" : "book"}
              aria-label={b.title + (i === index ? " 상세 보기" : " 선택")}
              aria-pressed={i === index}
              onClick={() => {
                if (i === index) {
                  remember();
                  router.push(b.href);
                } else choose.current(i);
              }}
            >
              {b.art}
            </button>
          ))}
        </div>
        <div className="bookData" ref={data}>
          <div className="description" aria-live="polite" aria-atomic>
            <div className="caption">
              <h1>{book.title}</h1>
              <span>{book.dates}</span>
            </div>
            <p>{book.home}</p>
            <div className="projectMeta">
              <strong>{book.field}</strong>
              <span>{book.tech}</span>
            </div>
          </div>
          <Link className="read" href={book.href} onNavigate={remember}>
            <span>{book.career ? "경력" : "프로젝트"} 살펴보기</span>
            <ArrowRight aria-hidden strokeWidth={1.5} />
          </Link>
        </div>
      </section>
      <div className="controls">
        <div
          role="group"
          className={hint ? "pager hint" : "pager"}
          aria-label="프로젝트 이동"
        >
          <button
            aria-label="이전 프로젝트"
            aria-disabled={index === last}
            onClick={() => choose.current(index + 1)}
          >
            <ArrowLeft aria-hidden strokeWidth={1.5} />
          </button>
          <span className="count">
            <b>{pad(items.length - index)}</b>
            <span>/</span>
            {pad(items.length)}
          </span>
          <button
            className="next"
            data-move={index === 0 ? "start" : "1"}
            aria-label={
              index === 0
                ? "첫 프로젝트로 돌아가기"
                : hint
                  ? "스크롤로 넘기기, 다음 프로젝트"
                  : "다음 프로젝트"
            }
            onClick={() => choose.current(index === 0 ? last : index - 1)}
          >
            <span className="legend">스크롤로 넘기기</span>
            {index === 0 ? (
              <ArrowUpToLine aria-hidden />
            ) : (
              <ArrowRight aria-hidden strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
