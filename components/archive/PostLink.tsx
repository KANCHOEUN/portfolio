import type { BlogPost } from "@/data/types";
import { ArrowUpRight } from "lucide-react";
export function PostLink({
  post,
  variant,
}: {
  post: BlogPost;
  variant: "compact" | "full" | "list";
}) {
  const split = post.title.lastIndexOf(" ") + 1;
  const title = (
    <>
      {post.title.slice(0, split)}
      <span className="linkEnd">
        {post.title.slice(split)}
        <ArrowUpRight aria-hidden />
      </span>
    </>
  );
  return (
    <a
      className={variant === "list" ? "postTitle" : undefined}
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={post.title + " (새 탭)"}
      title={variant === "compact" ? post.description : undefined}
    >
      {variant === "list" ? title : <span>{title}</span>}
      {variant === "full" && <small>{post.description}</small>}
    </a>
  );
}
