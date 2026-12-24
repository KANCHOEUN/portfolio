"use client";
import { useVisitState } from "./useVisitState";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/types";
import { PostLink } from "./PostLink";
type Group = {
  label: string;
  rows: { post: BlogPost; title: string; href: string; cloth: string }[];
};
export function ReadingList({ groups }: { groups: Group[] }) {
  const [topic, setTopic] = useVisitState("topic", "전체");
  const options = [
    { label: "전체", rows: groups.flatMap((g) => g.rows) },
    ...groups,
  ];
  return (
    <div className="writing">
      <aside>
        <h1>기술 글</h1>
        <div className="subjectList" role="group" aria-label="주제별로 보기">
          {options.map(({ label, rows }) => (
            <button
              key={label}
              aria-pressed={topic === label}
              aria-controls="readingList"
              onClick={(e) => {
                setTopic(label);
                if (
                  (e.currentTarget.closest("main")?.getBoundingClientRect()
                    .top ?? 0) < 0
                )
                  window.scrollTo(0, 0);
              }}
            >
              {label}
              <span>{rows.length}</span>
            </button>
          ))}
        </div>
      </aside>
      <div id="readingList" aria-live="polite">
        {groups.map(({ label, rows }) => (
          <section key={label} hidden={topic !== "전체" && topic !== label}>
            <h2>{label}</h2>
            <ul>
              {rows.map(({ post, title, href, cloth }) => (
                <li key={post.id}>
                  <PostLink post={post} variant="list" />
                  <Link
                    className="postBook"
                    href={href}
                    style={{ "--cover": cloth } as React.CSSProperties}
                    aria-label={title + " 프로젝트 보기"}
                  >
                    {title}
                    <ArrowRight aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
