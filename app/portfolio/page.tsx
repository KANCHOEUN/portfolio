import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { books, dates, resolveFile, type Book } from "@/data/archive/books";
import { content } from "@/data/archive/content";
import { Frame } from "@/components/archive/Frame";
import { Volume } from "@/components/archive/Volume";
import { Enlarge } from "@/components/archive/Illustration";
import { Features, Chapters } from "@/components/archive/Sections";
import { SectionTarget } from "@/components/archive/SectionTarget";
import { Related } from "@/components/archive/Related";
import Home from "../page";

type Props = { searchParams: Promise<{ file?: string | string[] }> };
export async function generateMetadata({ searchParams }: Props) {
  const { file } = await searchParams;
  const { book, section } = resolveFile(typeof file === "string" ? file : "");
  return {
    title: book
      ? book.title + (section === "related" ? " 관련 글" : "")
      : "프로젝트",
    description: book?.home,
  };
}
function Sidebar({ book }: { book: Book }) {
  const i = books.indexOf(book);
  return (
    <aside aria-label="프로젝트 정보">
      <div className="bookColumn">
        <div className="smallBook">
          <Volume book={book} open />
        </div>
        <nav className="bookNav" aria-label="프로젝트 이동">
          {[books[i - 1], books[i + 1]].map(
            (b, n) =>
              b && (
                <Link
                  key={b.slug}
                  className="spine"
                  href={b.href}
                  rel={n ? "prev" : "next"}
                  aria-label={(n ? "이전" : "다음") + " 프로젝트 " + b.title}
                >
                  <Volume book={b} />
                </Link>
              ),
          )}
        </nav>
      </div>
      <dl className="specs">
        <dt>기간</dt>
        <dd>{dates(book)}</dd>
        <dt>분야</dt>
        <dd>{book.field}</dd>
        <dt>기술</dt>
        <dd className="personalTech">
          {book.techStack.map((t) => t.replaceAll(" ", "\u00a0")).join(", ")}
        </dd>
        {book.githubUrl && (
          <>
            <dt>저장소</dt>
            <dd>
              <a
                className="social"
                href={book.githubUrl}
                aria-label={book.title + " GitHub 저장소"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github aria-hidden />
              </a>
            </dd>
          </>
        )}
      </dl>
    </aside>
  );
}
function Detail({ book }: { book: Book }) {
  const {
    images = [],
    overview,
    background,
    responsibilities,
    features,
    chapters,
  } = content[book.slug];
  return (
    <article>
      <section className="intro" aria-labelledby="caseName">
        <h1 id="caseName">{book.title}</h1>
        <div className="deck">
          {book.slug === "focus" ? book.name : book.summary}
        </div>
        {images.length === 1 && (
          <figure>
            <Enlarge image={images[0]} variant="showcase" />
          </figure>
        )}
        {images.length > 1 && (
          <figure>
            <div
              className="screenStrip"
              tabIndex={0}
              role="group"
              aria-label={book.title + " 화면 " + images.length + "장"}
            >
              {images.map((image) => (
                <Enlarge key={image.src} variant="strip" image={image} />
              ))}
            </div>
          </figure>
        )}
        <div className="profileRows">
          <h2>프로젝트 소개</h2>
          <div>
            <p>{overview}</p>
          </div>
          {background && (
            <>
              <h2>기획 배경</h2>
              <div>
                {background.map(({ heading, body }) => (
                  <section key={heading}>
                    <h3>{heading}</h3>
                    <p>{body}</p>
                  </section>
                ))}
              </div>
            </>
          )}
          <h2>담당 역할</h2>
          <div>
            {responsibilities.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>
      <Features features={features} />
      <Chapters chapters={chapters} posts={book.relatedPosts} />
      {book.slug === "focus" && (
        <Link className="cvReturn" href="/resume/">
          이력서 보기 <ArrowRight aria-hidden />
        </Link>
      )}
    </article>
  );
}
export default async function Portfolio({ searchParams }: Props) {
  const { file } = await searchParams;
  if (file === undefined) return <Home />;
  const { book, section } = resolveFile(typeof file === "string" ? file : "");
  if (!book)
    return (
      <Frame>
        <div className="reader">
          <h1>프로젝트를 찾을 수 없습니다.</h1>
          <Link className="read" href="/">
            프로젝트 목록으로 <ArrowRight aria-hidden />
          </Link>
        </div>
      </Frame>
    );
  const related = section === "related";
  return (
    <Frame>
      <div
        className="reader"
        key={book.slug}
        style={{ "--tint": book.cloth } as React.CSSProperties}
      >
        <nav className="breadcrumb" aria-label="현재 위치">
          <Link href="/">프로젝트</Link>
          <span aria-hidden>/</span>
          {related && (
            <>
              <Link href={book.href}>{book.title}</Link>
              <span aria-hidden>/</span>
            </>
          )}
          <span aria-current="page">{related ? "관련 글" : book.title}</span>
        </nav>
        <div className="readerCols">
          <Sidebar book={book} />
          {related ? (
            <Related name={book.title} posts={book.relatedPosts} />
          ) : (
            <Detail book={book} />
          )}
        </div>
        {section === "diagram" && <SectionTarget />}
      </div>
    </Frame>
  );
}
