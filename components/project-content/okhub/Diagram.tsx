export default function OkHubDiagram() {
  return (
    <>
      <section id="okhub-drafts" className="mb-8 space-y-3">
        <h2 className="text-xl font-semibold">개인 초안과 팀 확정본 분리</h2>
        <p>
          작성 중인 기획이 팀의 개발 기준으로 쓰이지 않도록 GitHub 기본 브랜치의
          문서를 확정본으로 삼고, 편집 중인 초안은 사용자 기기에 저장했습니다.
        </p>
        <p>
          다른 문서로 이동했을 때 이전 초안이 잘못 표시되지 않도록 현재 문서에
          해당하는 초안만 복원합니다. 본문만 수정할 때는 문서 상단의
          메타데이터를 유지하도록 회귀 테스트를 작성했습니다.
        </p>
      </section>
      <section id="okhub-snapshot" className="mb-8 space-y-3">
        <h2 className="text-xl font-semibold">
          검색과 본문 조회 사이의 버전 고정
        </h2>
        <p>
          AI 도구가 기획 목록을 조회한 뒤 팀원이 문서를 병합하면, 같은 경로를
          다시 읽어도 검색 당시와 다른 내용이 반환될 수 있습니다.
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>목록 조회 시 기본 브랜치의 기준 커밋을 정합니다.</li>
          <li>다음 페이지도 같은 커밋에서 조회해 문서 목록을 유지합니다.</li>
          <li>본문 조회 시 문서 경로와 기준 커밋을 함께 전달합니다.</li>
        </ol>
        <p>
          원격 조회에 실패하면 오류를 반환합니다. 로컬 초안은 명시적으로 요청할
          때만 읽도록 분리했습니다.
        </p>
      </section>
    </>
  );
}
