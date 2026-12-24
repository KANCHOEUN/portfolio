import Link from "next/link";
import { TopButton } from "./TopButton";
const pages = [
  ["프로젝트", "/"],
  ["이력서", "/resume/"],
  ["기술 글", "/writing/"],
] as const;
export function Frame({
  children,
  home = false,
  active = "프로젝트",
}: {
  children: React.ReactNode;
  home?: boolean;
  active?: (typeof pages)[number][0];
}) {
  return (
    <div className={home ? "wrap home" : "wrap"}>
      <div className="stage">
        <header>
          <Link
            className="person"
            href="/"
            aria-label="HYE ARCHIVE · 조혜은 홈"
          >
            <svg
              className="seal"
              aria-hidden="true"
              stroke="#F478A3"
              viewBox="0 0 28 19"
              fill="none"
              strokeWidth="2.45"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M14 3.25Q10.75 1.5 8.35 1.5C3.95 1.5 1.55 4.65 1.55 9.55V16Q7.9 14.35 14 17.4Q20.1 14.35 26.45 16V9.55C26.45 4.65 24.05 1.5 19.65 1.5Q17.25 1.5 14 3.25Z" />
              <path d="M10.3 7v3.6M17.7 7v3.6" />
            </svg>
            <b>HYE ARCHIVE</b>
          </Link>
          <nav aria-label="메뉴">
            {pages.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={active === label ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main tabIndex={-1}>
          {children}
          {!home && <TopButton />}
        </main>
      </div>
    </div>
  );
}
