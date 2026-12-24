import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./styles/base.css";
import "./styles/library.css";
import "./styles/detail.css";
import "./styles/viewer.css";
import "./styles/writing.css";

export const metadata: Metadata = {
  title: { default: "프로젝트 · 조혜은", template: "%s · 조혜은" },
  description:
    "백엔드 엔지니어 조혜은의 프로젝트, 이력서, 기술 글을 모았습니다.",
  applicationName: "HYE ARCHIVE",
  formatDetection: { telephone: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        {children}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
