import type { ProjectContent } from "./types";
export const parsley: ProjectContent = {
  overview:
    "화상 스터디에 참여해 다른 사람과 화면을 공유할 수 있습니다. 직접 키운 허브를 수확해 도감을 채우고 도감 점수로 순위를 확인합니다.",
  responsibilities: [
    "팀원과 데이터베이스를 함께 설계하고 백엔드와 프론트엔드 개발을 분담했습니다. 스터디룸과 랭킹 API, 실시간 포인트 랭킹을 구현하고 React 기반의 웹 클라이언트를 개발했습니다. AWS EC2 인프라 구축과 서비스 배포에도 참여했습니다.",
  ],
  images: [
    {
      src: "/images/posts/parsley/thumbnail.png",
      alt: "PARSLEY 화면",
      width: 1332,
      height: 923,
    },
  ],
  features: [
    {
      name: "화상 스터디와 화면 공유",
      demos: [
        {
          label: "스터디룸 입장",
          caption: "스터디룸 입장",
          source: "/images/posts/parsley/enter-studyroom.mp4",
        },
      ],
    },
    {
      name: "허브 키우기와 도감 채우기",
      demos: [
        {
          label: "허브 심기",
          caption: "허브 심기",
          source: "/images/posts/parsley/simple-planting-herb.mp4",
        },
        {
          label: "허브 수확하기",
          caption: "허브 수확하기",
          source: "/images/posts/parsley/simple-harvest-herb.mp4",
        },
        {
          label: "대표 프로필",
          caption: "도감 - 대표 프로필 설정",
          source: "/images/posts/parsley/setting-profile.mp4",
        },
      ],
    },
    {
      name: "도감 점수로 내 순위 확인하기",
      demos: [
        {
          label: "실시간 순위 확인",
          caption: "실시간 순위 확인",
          source: "/images/posts/parsley/check-ranking.mp4",
        },
      ],
    },
  ],
  chapters: [
    {
      id: "high-level",
      title: "스터디룸과 화상 통신 구성",
      lead: "스터디 서비스와 화상 통신을 각각 Spring Boot와 OpenVidu로 처리했습니다.",
      refs: ["deploy-to-ec2-apply-https"],
      sections: [
        {
          heading: "스터디룸 접속",
          body: "Nginx가 웹 화면을 제공하고 API 요청을 Spring Boot 서버로 전달합니다. 스터디룸에서 사용하는 영상과 음성은 OpenVidu가 처리합니다.",
        },
        {
          heading: "데이터와 캐시",
          body: "서비스 데이터는 MySQL에 저장하고, 인증 토큰과 도감 순위는 별도의 Redis 인스턴스에서 관리했습니다. EC2에서는 Docker Compose로 각 서비스를 실행했습니다.",
          image: {
            src: "/images/posts/parsley/parsley-architecture.png",
            width: 2491,
            height: 1573,
            alt: "데이터와 캐시 다이어그램",
          },
        },
      ],
    },
    {
      id: "sequence-diagram",
      title: "도감 점수와 실시간 순위",
      lead: "점수가 바뀔 때 Redis의 순위를 갱신해 순위 조회마다 전체 점수를 다시 정렬하는 작업을 줄였습니다.",
      refs: [],
      sections: [
        {
          heading: "순위 조회",
          body: "먼저 Redis에서 순위 데이터를 확인합니다. 캐시가 비어 있으면 데이터베이스에서 상위 점수를 조회해 Redis의 정렬 집합에 저장합니다.",
        },
        {
          heading: "점수 변경",
          body: "사용자의 도감 점수가 오르면 순위에 진입할 수 있는 점수인지 확인합니다. 순위에 새로 진입한 사용자를 추가하거나 기존 사용자의 점수를 갱신합니다.",
          image: {
            src: "/images/posts/parsley/parsley-ranking-sequence-diagram.png",
            width: 1092,
            height: 1314,
            alt: "점수 변경 다이어그램",
          },
        },
      ],
    },
  ],
};
