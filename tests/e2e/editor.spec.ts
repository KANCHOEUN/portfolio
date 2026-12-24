import { test, expect } from "@playwright/test";

test("OkHub opens from the resume without a private repository link", async ({
  page,
}) => {
  await page.goto("/resume/");
  await page.getByRole("link", { name: /^OkHub/ }).click();
  await expect(page).toHaveURL(/file=intro5$/);
  const panel = page.locator("article");
  await expect(panel.getByRole("heading", { name: "OkHub" })).toBeVisible();
  await expect(page.locator(".specs a")).toHaveCount(0);
  await expect(page.getByText("2026.09 – 현재")).toBeVisible();
  await expect(page.locator(".personalTech")).toContainText(
    "Cloudflare Workers",
  );
  await expect(
    panel.getByText(/서비스를 기획하고 시스템 아키텍처를 설계했습니다/),
  ).toBeVisible();
  await expect(
    panel.getByText(/사전에 정의한 테스트 기준에 따라/),
  ).toBeVisible();
  await expect(panel.getByText(/기획서와 결정 기록을 한곳에서/)).toBeVisible();
  await expect(panel.getByText(/같은 OKF 문서를 바탕으로/)).toBeVisible();
  await expect(panel.getByText("지금 시작할 수 있는 업무 확인")).toBeVisible();
  await expect(panel.getByText("담당자별 업무 현황")).toBeVisible();
  await expect(panel.locator(".profileRows h3")).toHaveText([
    "업무 맥락을 파악하는 비용",
    "업무 우선순위를 판단하는 비용",
  ]);
  await expect(panel.locator("h2")).toHaveText([
    "프로젝트 소개",
    "기획 배경",
    "담당 역할",
    "주요 기능",
    "시스템 설계",
  ]);
  await page.goto("/portfolio/?file=diagram5");
  await expect(page.locator("#implementation")).toBeInViewport();
  await expect(panel.locator("#okhub-rules h4")).toHaveText([
    "작업 규칙과 이슈 완료 조건 검증",
    "승인 이후의 변경 감지",
  ]);
  await expect(
    panel.locator(".chapter h3 button span:nth-child(2)"),
  ).toHaveText([
    "YAML로 정의한 프로젝트와 저장소의 연결 관계",
    "AI 에이전트의 작업 규칙을 검증하는 MCP 워크플로우",
    "Git 동작을 추상화한 비동기 문서 검토",
  ]);
});
test("shelf selection, keyboard, scroll and Back preserve the active book", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("OkHub");
  await page.getByRole("button", { name: "Mockly 선택" }).click();
  await expect(page.locator(".count b")).toHaveText("02");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("h1")).toHaveText("Pigrest");
  await page.keyboard.press("End");
  await expect(page.locator("h1")).toHaveText("PARSLEY");
  await page.getByRole("button", { name: "첫 프로젝트로 돌아가기" }).click();
  await expect(page.locator("h1")).toHaveText("OkHub");
  await page.evaluate(() => window.scrollTo(0, innerHeight * 0.68));
  await expect(page.locator("h1")).toHaveText("Pigrest");
  await page.locator(".read").click();
  await expect(page).toHaveURL(/file=intro1$/);
  await expect(page.locator("#caseName")).toBeInViewport();
  await page.goBack();
  await expect(page.locator(".book.chosen")).toHaveAttribute(
    "aria-label",
    "Pigrest 상세 보기",
  );
});
test("spines match shelf order, feature and chapter folds work independently", async ({
  page,
}) => {
  await page.goto("/portfolio/?file=intro1");
  await expect(page.locator(".spine .vtitle")).toHaveText(["FOCUS", "Mockly"]);
  await page.locator(".featureList [data-all]").click();
  await expect(page.locator("#featureRows")).toBeHidden();
  await page.locator("#implementation + button").click();
  await expect(page.locator(".chapter [role=region]:visible")).toHaveCount(3);
  await page.locator("#implementation + button").click();
  await expect(page.locator(".chapter [role=region]:visible")).toHaveCount(0);
  await page.locator(".spine[rel=prev]").click();
  await expect(page).toHaveURL(/file=intro4$/);
  await expect(page.locator("#caseName")).toHaveText("Mockly");
  await expect(page.locator(".screenStrip img")).toHaveCount(4);
  await page.reload();
  await expect(page.locator("#caseName")).toHaveText("Mockly");
  await page.goBack();
  await expect(page.locator("#caseName")).toHaveText("Pigrest");
  await expect(page.locator("#featureRows")).toBeHidden();
});
test("invalid file has a way back to the shelf", async ({ page }) => {
  await page.goto("/portfolio/?file=invalid");
  await expect(page.locator("h1")).toHaveText("프로젝트를 찾을 수 없습니다.");
  await page.getByText("프로젝트 목록으로").click();
  await expect(page.locator(".books")).toBeVisible();
});
