import { Frame } from "@/components/archive/Frame";
import { ReadingList } from "@/components/archive/ReadingList";
import { books } from "@/data/archive/books";
import { topics } from "@/data/archive/topics";
export const metadata = { title: "기술 글" };
export default function WritingPage() {
  const posts = books.flatMap(({ relatedPosts, title, href, cloth }) =>
    relatedPosts.map((post) => ({ post, title, href, cloth })),
  );
  const byId = new Map(posts.map((p) => [p.post.id, p]));
  const groups = topics
    .map(([label, ids]) => ({
      label,
      rows: ids.flatMap((id) => byId.get(id) ?? []),
    }))
    .filter((g) => g.rows.length);
  const rest = posts.filter(
    (p) => !topics.some(([, ids]) => ids.includes(p.post.id)),
  );
  if (rest.length) groups.push({ label: "기타", rows: rest });
  return (
    <Frame active="기술 글">
      <ReadingList groups={groups} />
    </Frame>
  );
}
