import Link from "next/link";
import { Github, Linkedin, Dog, ArrowRight } from "lucide-react";
import { Frame } from "@/components/archive/Frame";
import { Credentials } from "@/components/archive/Credentials";
import { awards, qualifications } from "@/data/archive/credentials";
import { books, dates, type Book } from "@/data/archive/books";

export const metadata = { title: "이력서" };
const socials = [
  ["GitHub", "https://github.com/KANCHOEUN", Github],
  ["LinkedIn", "https://www.linkedin.com/in/hyeeun-cho-307554211", Linkedin],
  ["반려견 Instagram", "https://www.instagram.com/ddo_noniii/", Dog],
] as const;
function Row({ book }: { book: Book }) {
  const career = book.slug === "focus";
  const technologies = career ? book.techStack : book.homeTech;
  return (
    <Link className="cvRow cvProject" href={book.href}>
      <b>
        {book.name}
        <ArrowRight strokeWidth={1.5} aria-hidden />
      </b>
      <time>{dates(book)}</time>
      <div>
        <p className="cvSummary">
          {career ? "FOCUS · 커머스 플랫폼" : book.summary}
        </p>
        <p className="cvStack">
          <span>{career ? book.role : book.field}</span>
          <span>
            {technologies
              .map((tech) => tech.replaceAll(" ", "\u00a0"))
              .join(", ")}
          </span>
        </p>
        {career && (
          <ul className="careerDetails">
            <li>
              정액제·종량제 클라우드 상품과 옵션 조합형 상품의 가격 구조 설계 및
              구현
            </li>
            <li>동시 주문 시 재고 차감 누락을 막기 위해 Atomic Update 적용</li>
            <li>여러 서비스 호출을 한 트랜잭션으로 묶는 어노테이션 설계</li>
          </ul>
        )}
      </div>
    </Link>
  );
}
export default function ResumePage() {
  const career = books.find((b) => b.slug === "focus")!;
  return (
    <Frame active="이력서">
      <div className="cv">
        <aside>
          <h1>조혜은</h1>
          <p>백엔드 엔지니어</p>
          <p className="bio">
            주로 Java와 Spring으로 서버를 개발합니다. 코드가 예상과 다르게
            동작하면 원인을 파고들고, 그 과정에서 배운 것을 글로 남깁니다.
          </p>
          <div className="cvLinks">
            {socials.map(([label, href, Icon]) => (
              <a
                key={label}
                className="social"
                aria-label={label}
                title={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden />
              </a>
            ))}
          </div>
        </aside>
        <article>
          <section>
            <h2>경력</h2>
            <Row book={career} />
          </section>
          <section>
            <h2>프로젝트</h2>
            {books
              .filter((b) => b !== career)
              .reverse()
              .map((book) => (
                <Row key={book.slug} book={book} />
              ))}
          </section>
          <section>
            <h2>교육</h2>
            <div className="cvRow">
              <div>
                <b>삼성 청년 소프트웨어 아카데미 7기</b>
                <p>
                  삼성전자 멀티캠퍼스 · 소프트웨어 교육과 팀 프로젝트 1,600시간
                  이수
                </p>
              </div>
              <time>2022.01 – 2022.12</time>
            </div>
            <div className="cvRow">
              <div>
                <b>숭실대학교 소프트웨어학부</b>
                <p>소프트웨어 공학 학사</p>
              </div>
              <time>2017 – 2022</time>
            </div>
          </section>
          <Credentials heading="수상" id="awards" entries={awards} />
          <Credentials
            heading="자격·평가"
            id="qualifications"
            entries={qualifications}
          />
        </article>
      </div>
    </Frame>
  );
}
