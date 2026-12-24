"use client";
import { useState, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { BlogPost } from "@/data/types";
import ArticleViewer from "@/components/editor/article-viewer";
import { ThemeProvider } from "@/components/theme-provider";
import "react-notion-x/src/styles.css";
import "prismjs/themes/prism-tomorrow.css";
import "katex/dist/katex.min.css";
import "./related.css";

function ReadingTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button
      aria-label={dark ? "밝은 테마로 변경" : "어두운 테마로 변경"}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
// Old shared related-file URLs still open the in-page reader.
export function Related({ name, posts }: { name: string; posts: BlogPost[] }) {
  const [post, setPost] = useState<BlogPost>();
  const lastLink = useRef<HTMLAnchorElement>(null);
  function close() {
    setPost(undefined);
    lastLink.current?.focus({ preventScroll: true });
  }
  return (
    <article className="related">
      <h1>{name} 관련 글</h1>
      <div className="morePosts">
        {posts.map((p) => (
          <a
            key={p.id}
            href={p.url}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              lastLink.current = e.currentTarget;
              setPost(p);
            }}
          >
            {p.title}
            <small>{p.description}</small>
          </a>
        ))}
      </div>
      {post && (
        <ThemeProvider
          attribute="data-reader"
          defaultTheme="light"
          enableSystem={false}
        >
          <div
            className="postReader"
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
            }}
          >
            {post.url.includes("notion.so/") && <ReadingTheme />}
            <ArticleViewer article={post} onClose={close} />
          </div>
        </ThemeProvider>
      )}
    </article>
  );
}
