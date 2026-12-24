import { Frame } from "@/components/archive/Frame";
import { Shelf } from "@/components/archive/Shelf";
import { Volume } from "@/components/archive/Volume";
import { books, dates } from "@/data/archive/books";

export default function Home() {
  const items = books.map((book) => ({
    title: book.title,
    href: book.href,
    field: book.field,
    home: book.home,
    tech: book.homeTech.join(" · "),
    width: book.width,
    dates: dates(book),
    career: book.slug === "focus",
    art: (
      <>
        <Volume book={book} />
        <Volume book={book} open />
      </>
    ),
  }));
  return (
    <Frame home>
      <Shelf items={items} />
    </Frame>
  );
}
