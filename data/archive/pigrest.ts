import type { ProjectContent } from "./types";
export const pigrest: ProjectContent = {
  overview:
    "이미지와 글을 담은 게시물을 핀이라고 부릅니다. 핀을 작성하다가 다른 기기로 옮겨도 마지막으로 저장된 초안부터 이어 쓸 수 있습니다.",
  responsibilities: [
    "2인 팀에서 서비스를 공동으로 기획하고 백엔드 개발을 전담했습니다. 데이터베이스와 API를 설계하고 서버 인프라와 CI/CD 파이프라인을 구축했습니다. 회원 인증과 핀 상세 조회, 초안 자동 저장 기능을 구현했습니다.",
  ],
  images: [
    {
      src: "/images/posts/pigrest/thumbnail.png",
      alt: "Pigrest 화면",
      width: 2737,
      height: 1712,
    },
  ],
  features: [
    {
      name: "아이디와 비밀번호로 회원가입 및 로그인",
    },
    {
      name: "프로필 조회와 닉네임·소개 수정",
    },
    {
      name: "핀 상세 보기",
    },
    {
      name: "게시물 초안 자동 저장과 이어 쓰기",
    },
  ],
  chapters: [
    {
      id: "architecture",
      title: "초안 자동 저장과 동시성 제어",
      lead: "초안을 데이터베이스에 저장하는 동안 추가한 내용도 다음 저장에 포함되도록 설계했습니다.",
      refs: ["cache-ttl-autosave-system"],
      sections: [
        {
          heading: "작성 중인 초안 저장과 조회",
          body: "입력할 때마다 데이터베이스에 쓰는 부담을 줄이기 위해 Write Behind 방식을 적용했습니다. 초안을 Redis Hash에 먼저 저장하고 스케줄러가 주기적으로 데이터베이스에 반영합니다.\n\n다른 기기에서 이어 쓸 때도 먼저 Redis에서 최신 초안을 찾습니다. 캐시의 유효 기간(TTL)이 지났다면 데이터베이스에서 초안을 읽어 캐시를 다시 채웁니다.",
        },
        {
          heading: "변경된 초안만 동기화",
          body: "처음에는 모든 초안을 검색해 저장할 대상을 찾았습니다. 이후에는 내용이 바뀐 초안의 ID만 Redis Set에 기록해 전체 키를 조회하는 과정을 없앴습니다.\n\nRedis 파이프라인으로 여러 명령을 모아 전송했습니다. 요청 1,000건의 처리 시간은 약 1,450ms에서 264ms로 줄었습니다.",
          image: {
            src: "/images/posts/pigrest/auto-save-sequence.svg",
            width: 809,
            height: 742,
            alt: "변경된 초안만 동기화 다이어그램",
          },
          caption: "작성 중인 초안을 저장하고 동기화하는 과정",
        },
        {
          heading: "저장 도중에 들어온 변경 보호",
          body: "스케줄러가 초안을 읽은 뒤 사용자가 한 글자를 더 입력할 수 있습니다. 이때 이전 버전의 저장이 끝났다고 ID를 지우면 방금 입력한 글자가 다음 동기화에서 빠집니다.\n\n저장 전후에 초안 버전을 비교해 버전이 달라지면 ID를 남겨 다음 주기에 다시 처리하도록 설계했습니다. 이때 버전 확인과 ID 삭제를 하나의 Lua 스크립트로 묶어 두 작업 사이에 다른 요청이 끼어들지 않게 합니다.",
        },
      ],
    },
    {
      id: "uuid",
      title: "게시물 식별자와 저장 방식",
      lead: "생성 순서를 고려해 UUID v7을 선택하고, 식별자 하나를 16바이트로 저장했습니다.",
      refs: ["uuid"],
      sections: [
        {
          heading: "식별자 생성",
          body: "순차적으로 증가하는 번호는 다음 게시물의 ID를 추측하기 쉽습니다. 생성 시각을 포함하는 UUID v7을 선택해 식별자의 예측 가능성과 B-Tree 인덱스의 삽입 순서를 함께 고려했습니다.",
        },
        {
          heading: "저장 공간",
          body: "UUID를 36자 문자열 대신 BINARY(16)으로 저장했습니다. 문자당 1바이트로 계산하면 한 건에 20바이트, 1억 건에 약 2GB를 절약할 수 있습니다.",
        },
      ],
    },
    {
      id: "ci-cd-pipeline",
      title: "코드 검증과 배포 자동화",
      lead: "변경 사항을 병합하기 전에 테스트하고, main 브랜치에 반영한 버전을 배포했습니다.",
      refs: [],
      sections: [
        {
          heading: "변경 사항 검증",
          body: "풀 리퀘스트가 올라오면 GitHub Actions에서 빌드와 테스트를 실행하도록 구성했습니다.",
        },
        {
          heading: "이미지 배포",
          body: "main 브랜치에 코드를 푸시하면 Docker 이미지를 빌드해 Amazon ECR에 저장합니다. EC2에서는 Docker Compose로 애플리케이션과 MySQL, Redis를 함께 실행합니다.",
          image: {
            src: "/images/posts/pigrest/ci-cd-pipeline.png",
            width: 1916,
            height: 1698,
            alt: "이미지 배포 다이어그램",
          },
        },
      ],
    },
  ],
};
