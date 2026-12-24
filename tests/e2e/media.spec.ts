import { test, expect, type Locator } from "@playwright/test";
import { mockExternalContent } from "./helpers";

async function checkPlaybackStart(locator: Locator, start: number) {
  await locator.scrollIntoViewIfNeeded();
  const firstFrame = await locator.evaluate(async (element) => {
    const video = element as HTMLVideoElement;
    const frame = new Promise<number>((resolve) =>
      video.requestVideoFrameCallback((_, metadata) =>
        resolve(metadata.mediaTime),
      ),
    );
    await video.play();
    const time = await frame;
    video.pause();
    return time;
  });
  expect(firstFrame).toBeCloseTo(start, 1);
  if (!start) return;
  const rewound = await locator.evaluate(async (element) => {
    const video = element as HTMLVideoElement;
    const seeked = new Promise<void>((resolve) =>
      video.addEventListener("seeked", () => resolve(), { once: true }),
    );
    video.currentTime = 0;
    await seeked;
    return video.currentTime;
  });
  expect(rewound).toBe(0);
}

test.beforeEach(async ({ page }) => {
  await mockExternalContent(page);
});
test("image modal closes by Escape/button and returns keyboard focus", async ({
  page,
}) => {
  await page.goto("/portfolio?file=intro3");
  const trigger = page.getByRole("button", {
    name: "PARSLEY 화면 이미지 확대",
  });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: "PARSLEY 화면 확대 이미지" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "확대 이미지 닫기" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "확대 이미지 닫기" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
test("demo requests no GIF or MP4 body before explicit play; only selected video loads", async ({
  page,
}) => {
  const mediaRequests: string[] = [];
  page.on("request", (request) => {
    if (/\.(gif|mp4)$/i.test(new URL(request.url()).pathname))
      mediaRequests.push(new URL(request.url()).pathname);
  });
  await page.goto("/portfolio?file=intro3");
  await page
    .getByRole("button", {
      name: "화상 스터디와 화면 공유",
      exact: true,
    })
    .click();
  await page
    .getByRole("button", {
      name: "허브 키우기와 도감 채우기",
      exact: true,
    })
    .click();
  const videos = page.locator("video");
  await expect(videos).toHaveCount(2);
  await expect
    .poll(() =>
      videos.evaluateAll((elements) =>
        elements.map((element) => (element as HTMLVideoElement).readyState),
      ),
    )
    .toEqual([0, 0]);
  expect(mediaRequests).toEqual([]);
  await checkPlaybackStart(videos.first(), 1.4);
  await expect
    .poll(() =>
      videos
        .first()
        .evaluate((element) => (element as HTMLVideoElement).readyState),
    )
    .toBeGreaterThanOrEqual(2);
  expect(mediaRequests.length).toBeGreaterThan(0);
  expect(
    mediaRequests.every((path) => path.endsWith("/enter-studyroom.mp4")),
  ).toBe(true);
  await expect
    .poll(() =>
      videos
        .nth(1)
        .evaluate((element) => (element as HTMLVideoElement).readyState),
    )
    .toBe(0);
});
test("RE-VERSE demos load only on play and preserve the full timeline", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/\.(gif|mp4)$/i.test(new URL(request.url()).pathname))
      requests.push(new URL(request.url()).pathname);
  });
  await page.goto("/portfolio?file=intro2");
  await page.locator(".featureList [data-all]").click();
  const videos = page.locator("video");
  await expect(videos).toHaveCount(4);
  expect(
    await videos.evaluateAll((elements) =>
      elements.every((element) => {
        const video = element as HTMLVideoElement;
        return (
          video.poster.endsWith(".webp") &&
          video.preload === "none" &&
          !video.autoplay &&
          video.paused &&
          video.readyState === 0
        );
      }),
    ),
  ).toBe(true);
  expect(requests).toEqual([]);
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(9);
  for (const tab of await tabs.all()) {
    await tab.click();
    const locator = page.locator(
      "#" + (await tab.getAttribute("aria-controls")) + " video",
    );
    await expect(locator).toBeVisible();
    const url = new URL(
      await locator.evaluate((node) => (node as HTMLVideoElement).src),
    );
    const start = Number(url.hash.slice(3));
    if (/voice|select-character|음성/.test(decodeURI(url.pathname))) {
      expect(start).toBe(0);
    } else {
      expect(start).toBeGreaterThan(0);
    }
    await checkPlaybackStart(locator, start);
  }
});

test("switching demos cancels the previous transfer and keeps its position", async ({
  page,
}) => {
  await page.goto("/portfolio?file=intro2");
  const section = page.getByRole("button", {
    name: /사진과 글로 추억 기록하기/,
  });
  await section.click();
  const first = page.locator("#demo-0-0-panel video");
  const second = page.locator("#demo-0-1-panel video");
  await first.scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");

  // Keep the first transfer open long enough to observe real cancellation.
  const network = await page.context().newCDPSession(page);
  await network.send("Network.enable");
  await network.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 100,
    downloadThroughput: 200_000,
    uploadThroughput: 200_000,
  });
  const firstRequest = page.waitForEvent("request", (request) =>
    request.url().includes("write-post-at-my-archive.mp4"),
  );
  await first.evaluate(async (node) => {
    const video = node as HTMLVideoElement;
    await video.play();
    await new Promise<void>((resolve) =>
      video.addEventListener("timeupdate", () => resolve(), { once: true }),
    );
    video.pause();
  });
  const pausedAt = await first.evaluate(
    (node) => (node as HTMLVideoElement).currentTime,
  );
  expect(pausedAt).toBeGreaterThan(0.4);
  const request = await firstRequest;
  await page.getByRole("tab", { name: "추억 조회" }).click();
  await second.evaluate((node) => (node as HTMLVideoElement).play());
  await expect
    .poll(() => request.failure()?.errorText)
    .toContain("ERR_ABORTED");
  await expect(first).toHaveCount(0);
  await page.getByRole("tab", { name: "추억 작성" }).click();

  await first.scrollIntoViewIfNeeded();
  const resumedAt = await first.evaluate(async (node) => {
    const video = node as HTMLVideoElement;
    await video.play();
    return video.currentTime;
  });
  expect(Math.abs(resumedAt - pausedAt)).toBeLessThan(0.1);
  await expect(second).toHaveCount(0);
  await section.click();
  await expect(page.locator("video")).toHaveCount(0);
});
