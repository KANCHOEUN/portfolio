"use client";
import { useVisitState } from "./useVisitState";
import { ChevronDown } from "lucide-react";
import type { BlogPost } from "@/data/types";
import type { Feature, Chapter } from "@/data/archive/types";
import { Demos } from "./Demos";
import { Enlarge } from "./Illustration";
import { PostLink } from "./PostLink";

function useFolds(key: string, count: number) {
  const [open, setOpen] = useVisitState<number[]>(key, []);
  const all = open.length === count;
  return {
    toggle: (
      <button
        data-all
        onClick={() =>
          setOpen(all ? [] : Array.from({ length: count }, (_, i) => i))
        }
      >
        {all ? "모두 접기" : "모두 펼치기"}
      </button>
    ),
    button: (i: number, id: string) => ({
      "data-fold": id,
      "aria-controls": id,
      "aria-expanded": open.includes(i),
      onClick: () =>
        setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i]),
    }),
    isOpen: (i: number) => open.includes(i),
  };
}
export function Features({ features }: { features: Feature[] }) {
  const details = features.filter((f) => f.description || f.demos);
  const folds = useFolds("features", details.length);
  const [visible, setVisible] = useVisitState("visible", true);
  if (!features.length) return null;
  return (
    <section className="reading featureList" aria-labelledby="features">
      <div className="sectionHead">
        <h2 id="features">주요 기능</h2>
        {details.length ? (
          folds.toggle
        ) : (
          <button
            data-all
            aria-expanded={visible}
            aria-controls="featureRows"
            onClick={() => setVisible(!visible)}
          >
            {visible ? "모두 접기" : "모두 펼치기"}
          </button>
        )}
      </div>
      <ul id="featureRows" hidden={!visible}>
        {features.map((f) => {
          const i = details.indexOf(f);
          if (i < 0)
            return (
              <li className="featureLine" key={f.name}>
                {f.name}
              </li>
            );
          const id = "feature-" + i;
          return (
            <li className="feature" key={f.name}>
              <button {...folds.button(i, id)}>
                {f.name}
                <ChevronDown aria-hidden />
              </button>
              <div id={id} hidden={!folds.isOpen(i)}>
                {f.description && <p>{f.description}</p>}
                {f.demos && folds.isOpen(i) && (
                  <Demos name={f.name} items={f.demos} index={i} />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
export function Chapters({
  chapters,
  posts,
}: {
  chapters: Chapter[];
  posts: BlogPost[];
}) {
  const folds = useFolds("chapters", chapters.length);
  const extra = posts.filter(
    (p) => !chapters.some((c) => c.refs?.includes(p.id)),
  );
  return (
    <>
      <section className="reading" aria-labelledby="implementation">
        <div className="sectionHead">
          <h2 id="implementation">시스템 설계</h2>
          {folds.toggle}
        </div>
        {chapters.map((c, i) => {
          const linked = posts.filter((p) => c.refs?.includes(p.id));
          return (
            <section className="chapter" id={c.id} key={c.id}>
              <h3>
                <button {...folds.button(i, "body-" + i)} id={"fold-" + i}>
                  <span className="ordinal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{c.title}</span>
                  <ChevronDown aria-hidden />
                </button>
              </h3>
              <p className="lead">{c.lead}</p>
              {!!linked.length && (
                <div className="references">
                  <span>관련 글</span>
                  <div>
                    {linked.map((post) => (
                      <PostLink post={post} variant="compact" key={post.id} />
                    ))}
                  </div>
                </div>
              )}
              <div
                id={"body-" + i}
                aria-labelledby={"fold-" + i}
                role="region"
                hidden={!folds.isOpen(i)}
              >
                <div className="explanation">
                  {c.sections.map((s) => (
                    <section key={s.heading}>
                      <h4>{s.heading}</h4>
                      {s.body.split("\n\n").map((line, j) => (
                        <p key={j}>
                          {line
                            .split("`")
                            .map((part, n) =>
                              n % 2 ? <code key={n}>{part}</code> : part,
                            )}
                        </p>
                      ))}
                      {s.image && (
                        <figure>
                          <Enlarge image={s.image} variant="zoomImage" />
                          {s.caption && <figcaption>{s.caption}</figcaption>}
                        </figure>
                      )}
                    </section>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </section>
      {!!extra.length && (
        <section className="reading remainder">
          <div className="sectionHead">
            <h2>그 외 기술 글</h2>
            <span>{extra.length}편</span>
          </div>
          <div className="morePosts">
            {extra.map((post) => (
              <PostLink post={post} key={post.id} variant="full" />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
