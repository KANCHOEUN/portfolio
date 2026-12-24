import type { ProjectContent } from "./types";
export const reverse: ProjectContent = {
  overview:
    "친구를 초대해 함께 찍은 사진과 글을 아카이브에 모을 수 있습니다. 가상공간에서 포토북을 함께 보며 음성이나 채팅으로 이야기를 나눕니다.",
  responsibilities: [
    "팀원과 데이터베이스를 함께 설계하고 백엔드 개발을 분담해 포토북과 아카이브 API를 구현했습니다. 퍼블릭·프라이빗 서브넷을 분리한 다중 가용 영역(Multi-AZ) 기반의 Amazon EKS 배포 환경 설계와 구축에 참여했습니다. GitLab CI와 Argo CD를 활용한 CI/CD 파이프라인 구축도 일부 맡았습니다.",
  ],
  images: [
    {
      src: "/images/posts/re-verse/thumbnail.jpg",
      alt: "RE-VERSE 화면",
      width: 3430,
      height: 2287,
    },
  ],
  features: [
    {
      name: "사진과 글로 추억 기록하기",
      demos: [
        {
          label: "추억 작성",
          caption: "텍스트 에디터로 추억 작성하기",
          source: "/images/posts/re-verse/write-post-at-my-archive.mp4",
        },
        {
          label: "추억 조회",
          caption: "작성한 추억들 보기",
          source:
            "/images/posts/re-verse/write-and-view-post-at-friend-archive.mp4",
        },
      ],
    },
    {
      name: "아카이브에 친구 초대하기",
      demos: [
        {
          label: "친구 초대",
          caption: "아카이브 관리 - 친구에게 공유하기",
          source: "/images/posts/re-verse/invite-friend-to-archive.mp4",
        },
        {
          label: "3D 공간에서 관리",
          caption: "아카이브 3D 공간 - 친구에게 공유하기/내보내기",
          source:
            "/images/posts/re-verse/invite-and-remove-friend-from-archive.mp4",
        },
      ],
    },
    {
      name: "가상공간에서 채팅과 음성 대화 나누기",
      demos: [
        {
          label: "사용 가이드",
          caption: "RE-VERSE 사용 가이드",
          source: "/images/posts/re-verse/archive-description.mp4",
        },
        {
          label: "음성 채팅",
          caption: "아카이브 내 음성 채팅",
          source: "/images/posts/re-verse/아카이브-음성-채팅.mp4",
        },
      ],
    },
    {
      name: "캐릭터 선택과 미니게임",
      demos: [
        {
          label: "캐릭터 선택",
          caption: "캐릭터 선택",
          source: "/images/posts/re-verse/select-character.mp4",
        },
        {
          label: "개발자 소개",
          caption: "개발자 소개",
          source: "/images/posts/re-verse/developer-info.mp4",
        },
        {
          label: "미니게임",
          caption: "미니게임",
          source: "/images/posts/re-verse/mine-game.mp4",
        },
      ],
    },
  ],
  chapters: [
    {
      id: "system-design",
      title: "외부 요청과 애플리케이션 서버 분리",
      lead: "외부 요청이 로드 밸런서를 거쳐 내부 서버에 도달하도록 구성했습니다.",
      refs: [],
      sections: [
        {
          heading: "외부에 노출되는 지점",
          body: "이전 프로젝트에서는 EC2의 공인 IP로 직접 접근하는 시도가 있었습니다. RE-VERSE에서는 인터넷 게이트웨이로 들어온 요청을 퍼블릭 서브넷의 Application Load Balancer가 받도록 구성했습니다.",
        },
        {
          heading: "애플리케이션의 위치",
          body: "서비스를 실행하는 EC2 인스턴스는 프라이빗 서브넷에 배치했습니다. 외부 사용자는 이 인스턴스에 직접 연결하지 않고 로드 밸런서를 통해 서비스를 이용합니다.",
          image: {
            src: "/images/posts/re-verse/architecture.png",
            width: 2662,
            height: 1566,
            alt: "애플리케이션의 위치 다이어그램",
          },
        },
      ],
    },
    {
      id: "ci-cd-pipeline",
      title: "GitLab CI와 Argo CD를 이용한 배포",
      lead: "이미지를 빌드하는 단계와 클러스터에 배포하는 단계를 나눴습니다.",
      refs: ["gitlab-ci", "argo-cd"],
      sections: [
        {
          heading: "이미지 빌드",
          body: "코드를 커밋하면 GitLab Runner가 이미지를 빌드해 Amazon ECR에 올리고, 배포 설정의 이미지 태그를 갱신합니다.",
        },
        {
          heading: "클러스터 반영",
          body: "Argo CD가 GitLab의 배포 설정 변경을 확인하고 해당 버전을 Amazon EKS에 배포합니다.",
          image: {
            src: "/images/posts/re-verse/ci-cd-pipeline.png",
            width: 2361,
            height: 937,
            alt: "클러스터 반영 다이어그램",
          },
        },
      ],
    },
  ],
};
