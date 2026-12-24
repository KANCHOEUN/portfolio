import type { ProjectContent } from "./types";
export const mockly: ProjectContent = {
  overview:
    "지원 직무와 자기소개를 입력하면 AI 면접관이 답변에 맞춰 후속 질문을 합니다. 면접을 마치면 질문과 답변을 다시 보며 항목별 피드백을 확인할 수 있습니다.",
  responsibilities: [
    "2인 팀에서 백엔드 설계와 개발을 전담했습니다. 데이터베이스와 API를 설계하고 서버 인프라를 구축했으며, CI/CD 파이프라인을 구성해 빌드와 배포를 자동화했습니다.",
    "서비스 기획과 구독 정책 수립을 주도하고, AI 면접 프롬프트와 피드백 평가 기준 설계에 참여했습니다.",
  ],
  images: [
    {
      src: "/images/projects/mockly/v1.3/01-interview-setup.png",
      alt: "면접 설정",
      width: 1080,
      height: 2340,
    },
    {
      src: "/images/projects/mockly/v1.3/02-live-session.png",
      alt: "음성 면접",
      width: 1080,
      height: 2340,
    },
    {
      src: "/images/projects/mockly/v1.3/03-interview-detail.png",
      alt: "면접 기록",
      width: 1080,
      height: 2340,
    },
    {
      src: "/images/projects/mockly/v1.3/04-feedback.png",
      alt: "면접 피드백",
      width: 1080,
      height: 2340,
    },
  ],
  features: [
    {
      name: "회원 인증",
      description: "Google 계정으로 로그인해 모의 면접을 시작합니다.",
    },
    {
      name: "구독 및 결제",
      description:
        "플랜별 이용 한도와 요금을 비교해 구독하고, 플랜을 변경할 때 추가 결제 금액과 다음 결제일을 확인합니다.",
    },
    {
      name: "AI 모의 면접",
      description:
        "자기소개와 지원 직무에 맞는 질문에 음성으로 답합니다. AI 면접관은 답변에 이어 꼬리 질문을 합니다.",
    },
    {
      name: "면접 피드백",
      description:
        "면접 기록에서 질문과 답변을 다시 보고, 항목별 평가와 개선할 점을 확인합니다.",
    },
  ],
  chapters: [
    {
      id: "mockly-data-consistency",
      title: "구독 결제와 다음 결제 예약",
      lead: "결제 직후 다음 회차를 예약하고, 실패한 예약은 스케줄러가 다시 시도합니다.",
      refs: ["transactional-outbox-payment"],
      sections: [
        {
          heading: "결제는 끝났지만 예약이 빠지는 경우",
          body: "첫 결제에 성공하면 구독을 활성화하고 PortOne에 다음 결제를 예약해야 합니다. 데이터베이스 변경과 외부 API 호출은 하나의 트랜잭션으로 묶을 수 없어 구독은 활성화돼도 다음 결제 예약은 누락될 수 있었습니다.",
        },
        {
          heading: "Transactional Outbox로 예약 작업 기록",
          body: "결제 정보와 구독 상태를 갱신하는 트랜잭션에 다음 결제 예약 작업도 기록했습니다. 이 작업을 Outbox 테이블에 남겨 외부 호출에 실패해도 다시 처리할 수 있게 했습니다.",
          image: {
            src: "/images/projects/mockly/mockly-transactional-outbox-diagram.png",
            width: 5500,
            height: 4620,
            alt: "Transactional Outbox로 예약 작업 기록 다이어그램",
          },
        },
        {
          heading: "즉시 처리와 재시도",
          body: "커밋 직후 별도 트랜잭션에서 다음 결제 예약을 바로 시도합니다. 실패하면 스케줄러가 Outbox에서 미처리 작업을 찾아 다시 요청합니다.\n\n정기 결제에는 PortOne의 Billing Key를 사용합니다. 결제 결과는 웹훅으로 받아 구독 상태에 반영하고, 연체와 미납 상태는 스케줄러로 관리합니다.",
        },
      ],
    },
    {
      id: "mockly-async-feedback",
      title: "면접 질문 전송과 비동기 피드백 생성",
      lead: "피드백을 생성하는 동안 데이터베이스 연결을 점유하지 않도록 AI 호출을 분리했습니다.",
      refs: ["llm-position-importance"],
      sections: [
        {
          heading: "면접 중 질문 전달",
          body: "Spring AI로 생성한 질문을 SSE로 실시간 전송합니다. 구독 플랜에 따라 질문 수와 면접 이용 횟수를 제한합니다.",
        },
        {
          heading: "피드백 생성과 트랜잭션 분리",
          body: "k6 부하 테스트에서 AI 응답을 기다리는 동안 데이터베이스 연결을 계속 점유해 커넥션 풀이 고갈되는 문제를 확인했습니다.\n\n피드백 요청을 저장하고 커밋한 뒤 별도 실행기에서 AI를 호출합니다. 생성 상태 변경과 결과 저장은 각각 짧은 트랜잭션으로 처리합니다.",
        },
        {
          heading: "진행 상태와 실패 복구",
          body: "평가 항목별로 피드백을 받을 수 있도록 Native Structured Output으로 응답 형식을 지정했습니다. 앱에는 SSE로 생성 상태를 전달합니다.\n\n일시적인 오류가 발생하면 요청을 재시도합니다. 작업이 오래 멈춰 있으면 복구 스케줄러가 찾아 다시 요청합니다.",
        },
      ],
    },
    {
      id: "mockly-authentication",
      title: "로그인과 토큰 재사용 방지",
      lead: "토큰을 갱신할 때 기기를 확인하고, 로그아웃하면 남은 유효 기간에도 기존 토큰을 차단합니다.",
      refs: [],
      sections: [
        {
          heading: "Google 로그인과 토큰 갱신",
          body: "모바일 Google 로그인에 PKCE를 적용했습니다. 액세스 토큰을 재발급할 때는 기기 ID를 확인하고 리프레시 토큰도 함께 교체합니다(Refresh Token Rotation).",
          image: {
            src: "/images/posts/mockly/mockly-refresh-rotation.png",
            width: 5022,
            height: 3855,
            alt: "Google 로그인과 토큰 갱신 다이어그램",
          },
        },
        {
          heading: "로그아웃 이후의 요청",
          body: "JWT 액세스 토큰은 로그아웃 후에도 만료 전까지 유효할 수 있습니다. 로그아웃한 토큰을 Redis 차단 목록에 등록하고, 남은 유효 기간만큼만 보관합니다.\n\n리프레시 토큰도 함께 삭제해 새 액세스 토큰을 발급받지 못하게 했습니다.",
          image: {
            src: "/images/posts/mockly/mockly-logout.png",
            width: 5517,
            height: 2615,
            alt: "로그아웃 이후의 요청 다이어그램",
          },
        },
      ],
    },
  ],
};
