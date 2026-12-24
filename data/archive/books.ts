import { projects, getProjectPage } from "../projects";
import { shelf } from "./shelf";
import type { BlogPost } from "../types";

export type Book = (typeof shelf)[number] & {
  name: string;
  period: string;
  summary: string;
  role: string;
  href: string;
  githubUrl?: string;
  contribution?: string;
  relatedPosts: BlogPost[];
};

// Left to right, oldest first. Keep the public file IDs independent of shelf order.
export const books: Book[] = shelf.map((entry) => {
  if (entry.slug === "focus")
    return { ...entry, href: "/portfolio/?file=focus", relatedPosts: [] };
  const project = projects.find((p) => p.slug === entry.slug);
  const intro = project?.pages.find((page) => page.type === "intro");
  if (!project || !intro)
    throw new Error("등록되지 않은 프로젝트 " + entry.slug);
  const { name, period, summary, role, githubUrl, contribution, relatedPosts } =
    project;
  return {
    ...entry,
    name,
    period,
    summary,
    role,
    githubUrl,
    contribution,
    relatedPosts,
    href: "/portfolio/?file=" + intro.id,
  };
});
export function resolveFile(file: string) {
  const match = getProjectPage(file);
  const slug = file === "focus" ? "focus" : match?.project.slug;
  return {
    book: books.find((b) => b.slug === slug),
    section: match?.page.type ?? "intro",
  };
}
export const dates = (book: Book) =>
  book.period.replace(" ~ ", " – ").replace("현재 진행 중", "현재");
