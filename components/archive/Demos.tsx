"use client";
import { useVisitState } from "./useVisitState";
import DemoVideo from "@/components/common/DemoVideo";
import type { Demo } from "@/data/archive/types";

export function Demos({
  items,
  name,
  index,
}: {
  items: Demo[];
  name: string;
  index: number;
}) {
  const [active, setActive] = useVisitState("demo-" + index, 0);
  const id = (i: number) => "demo-" + index + "-" + i;
  if (items.length === 1) return <DemoVideo {...items[0]} />;
  return (
    <div className="demos">
      <div role="tablist" aria-label={name + " 시연 영상"}>
        {items.map(({ label }, i) => (
          <button
            key={label}
            id={id(i)}
            role="tab"
            aria-controls={id(i) + "-panel"}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const n = items.length;
              const next: Record<string, number> = {
                ArrowLeft: (i + n - 1) % n,
                ArrowRight: (i + 1) % n,
                Home: 0,
                End: n - 1,
              };
              if (
                e.ctrlKey ||
                e.metaKey ||
                e.altKey ||
                !Object.hasOwn(next, e.key)
              )
                return;
              e.preventDefault();
              setActive(next[e.key]);
              document.getElementById(id(next[e.key]))?.focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {items.map((demo, i) => (
        <div
          key={demo.source}
          role="tabpanel"
          id={id(i) + "-panel"}
          aria-labelledby={id(i)}
          hidden={i !== active}
        >
          {i === active && <DemoVideo {...demo} />}
        </div>
      ))}
    </div>
  );
}
