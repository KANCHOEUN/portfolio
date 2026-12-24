"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Illustration } from "@/data/archive/types";

type Point = { x: number; y: number; d?: number };
function Viewer({ image, close }: { image: Illustration; close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = modal.current!;
    const canvas = dialog.querySelector<HTMLDivElement>(".canvas")!;
    const img = canvas.querySelector("img")!;
    const pointers = new Map<number, Point>();
    let scale = 1,
      fit = 1,
      limit = 4,
      ready = false,
      dragged = false,
      start: Point;
    const center = () => ({
      x: canvas.clientWidth / 2,
      y: canvas.clientHeight / 2,
    });
    function zoom(value: number, anchor: Point = center(), target = anchor) {
      if (!ready) return;
      const next = Math.min(limit, Math.max(value, fit));
      const left =
        anchor.x -
        img.getBoundingClientRect().left +
        canvas.getBoundingClientRect().left;
      const top =
        anchor.y -
        img.getBoundingClientRect().top +
        canvas.getBoundingClientRect().top;
      img.style.width = img.naturalWidth * next + "px";
      img.style.height = img.naturalHeight * next + "px";
      canvas.scrollLeft = (left * next) / scale - target.x;
      canvas.scrollTop = (top * next) / scale - target.y;
      scale = next;
      canvas.classList.toggle("magnified", scale > fit + 0.0001);
      dialog.querySelector<HTMLButtonElement>("[data-minus]")!.disabled =
        scale <= fit;
      dialog.querySelector<HTMLButtonElement>("[data-plus]")!.disabled =
        scale >= limit;
    }
    function reset() {
      if (!img.naturalWidth || !canvas.clientWidth) return;
      fit = Math.min(
        canvas.clientWidth / img.naturalWidth,
        canvas.clientHeight / img.naturalHeight,
        1,
      );
      limit = Math.max(2, fit * 5);
      ready = true;
      zoom(fit);
    }
    const observer = new ResizeObserver(reset);
    const actions: Record<string, () => void> = {
      minus: () => zoom(scale / 1.5),
      plus: () => zoom(scale * 1.5),
      full: () => zoom(1),
      fit: () => zoom(fit),
    };
    dialog.onclick = (e) => {
      const action = (e.target as Element).closest("button")?.value;
      if (action) actions[action]();
    };
    dialog.onkeydown = (e) => {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        !["+", "=", "-", "0"].includes(e.key)
      )
        return;
      e.preventDefault();
      actions[e.key === "0" ? "fit" : e.key === "-" ? "minus" : "plus"]();
    };
    function point(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function gesture(): Point {
      const [a, b] = Array.from(pointers.values());
      return b
        ? {
            x: (a.x + b.x) / 2,
            y: (a.y + b.y) / 2,
            d: Math.hypot(a.x - b.x, a.y - b.y),
          }
        : a;
    }
    canvas.onpointerdown = (e) => {
      if (e.button !== 0 || pointers.size === 2) return;
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, point(e));
      dragged = pointers.size > 1;
      start = gesture();
    };
    canvas.onpointermove = (e) => {
      if (!pointers.has(e.pointerId)) return;
      const before = gesture();
      pointers.set(e.pointerId, point(e));
      const after = gesture();
      if (!dragged && Math.hypot(after.x - start.x, after.y - start.y) < 4)
        return;
      dragged = true;
      if (before.d && after.d)
        zoom((scale * after.d) / before.d, before, after);
      else canvas.scrollBy(before.x - after.x, before.y - after.y);
    };
    canvas.onpointerup = (e) => {
      if (!pointers.delete(e.pointerId)) return;
      if (!dragged) zoom(scale > fit + 0.0001 ? fit : fit * 2.5, point(e));
    };
    canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
      if (pointers.delete(e.pointerId)) dragged = true;
    };
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>("[data-close]")!.focus();
    observer.observe(canvas);
    img.onload = reset;
    reset();
    return () => {
      dialog.close();
      observer.disconnect();
      img.onload = null;
    };
  }, []);
  return (
    <dialog
      className="viewer"
      aria-label={image.alt + " 확대 이미지"}
      ref={modal}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="viewerBar">
        <button data-minus value="minus" aria-label="축소">
          <Minus aria-hidden />
        </button>
        <button data-plus value="plus" aria-label="확대">
          <Plus aria-hidden />
        </button>
        <button value="fit">화면 맞춤</button>
        <button value="full">원본 크기</button>
        <button data-close aria-label="확대 이미지 닫기" onClick={close}>
          닫기
        </button>
      </div>
      <div
        className="canvas"
        tabIndex={0}
        aria-label="이미지 보기. 클릭하거나 두 손가락으로 확대하고 드래그 또는 방향키로 이동하세요."
      >
        <Image
          {...image}
          alt={image.alt}
          draggable={false}
          unoptimized
          loading="eager"
        />
      </div>
    </dialog>
  );
}
export function Enlarge({
  image,
  variant,
}: {
  image: Illustration;
  variant: "showcase" | "strip" | "zoomImage";
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={trigger}
        className={variant}
        aria-label={image.alt + " 이미지 확대"}
        onClick={() => setOpen(true)}
      >
        <Image
          {...image}
          alt={image.alt}
          priority={variant === "showcase"}
          sizes={
            variant === "strip"
              ? "(max-width:760px) 40vw, 150px"
              : "(max-width:760px) 90vw, 648px"
          }
        />
        {variant === "strip" && <span>{image.alt}</span>}
      </button>
      {open && (
        <Viewer
          image={image}
          close={() => {
            setOpen(false);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </>
  );
}
