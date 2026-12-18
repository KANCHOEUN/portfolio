import Link from "next/link";
import Todo from "../common/Todo";

export default function OkHubInfo() {
  return (
    <>
      <p className="mb-3">
        백엔드와 프론트엔드 개발자가 서로 다른 시간에 일할 때, 메신저에서 합의한
        내용이 어느 버전의 기획에 반영됐는지 다시 찾아야 했습니다.
      </p>
      <p>
        OkHub는 GitHub에 저장한 Markdown 문서를 중심으로 기획 변경 이력과 관련
        이슈, 풀 리퀘스트를 함께 확인하는 팀 협업 도구입니다. 데스크톱 앱의 문서
        편집 기능과 외부 AI 도구가 팀 문서를 읽는 로컬 MCP 서버를 개발했습니다.
      </p>
      <h2 className="text-xl font-semibold mt-6 mb-4">주요 기능</h2>
      <Todo status="done" description="GitHub 저장소 연결">
        GitHub 계정으로 로그인하고, 다시 로그인할 때 마지막으로 사용한 문서
        저장소를 복원합니다.
      </Todo>
      <Todo status="done" description="문서 편집과 변경 이력 조회">
        문서별로 작성 중인 초안을 로컬에 저장하고, 확정된 문서의 이전 버전과
        변경 내용을 확인할 수 있습니다.
      </Todo>
      <Todo status="done" description="AI 도구에서 확정된 기획 조회">
        Codex 같은 MCP 클라이언트에서 프로젝트의 기획 문서를 검색하고, 검색
        시점과 같은 버전의 본문을 읽을 수 있습니다.
      </Todo>
      <Link
        className="inline-block mt-4 text-[var(--blue)] hover:underline"
        href="/portfolio?file=diagram5"
      >
        OkHub 설계 및 구현 보기 →
      </Link>
    </>
  );
}
