import type { Book } from "@/data/archive/books";
import { covers } from "./covers";
export function Volume({ book, open = false }: { book: Book; open?: boolean }) {
  return (
    <span
      aria-hidden
      className={open ? "volume open" : "volume"}
      style={
        {
          "--cloth": book.cloth,
          "--print": book.ink,
          "--height": book.height + "%",
        } as React.CSSProperties
      }
    >
      {open ? (
        covers[book.slug]
      ) : (
        <>
          <span className="vtitle">{book.title}</span>
          <span className="vfoot">{book.period.slice(0, 4)}</span>
        </>
      )}
    </span>
  );
}
