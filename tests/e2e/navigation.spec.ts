import { test, expect } from "@playwright/test";

for (const theme of ["dark", "light"]) {
  test(
    "Korean archive ignores old theme and language settings (" + theme + ")",
    async ({ page }) => {
      await page.addInitScript((theme) => {
        localStorage.setItem("theme", theme);
        localStorage.setItem("language", "en");
      }, theme);
      await page.goto("/about?language=en");
      await expect(page.locator("html")).toHaveAttribute("lang", "ko");
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        "rgb(255, 255, 255)",
      );
      await expect(page.locator(".book")).toHaveCount(6);
      await page.getByRole("link", { name: "이력서" }).click();
      await expect(page).toHaveURL(/\/resume\/$/);
      await expect(page.locator(".cv h2")).toHaveText([
        "경력",
        "프로젝트",
        "교육",
        "수상",
        "자격·평가",
      ]);
      await expect(page.locator("#awards li")).toHaveCount(7);
      await expect(page.locator("#qualifications li")).toHaveCount(3);
      await expect(
        page.getByRole("link", { name: "반려견 Instagram" }),
      ).toHaveAttribute("href", /ddo_noniii/);
      if (page.viewportSize()!.width <= 390) {
        await page.locator("#awards-toggle").click();
        await expect(page.locator("#awards small").first()).toBeVisible();
      }
    },
  );
}
test("topic filters and project links", async ({ page }) => {
  await page.goto("/writing/");
  await expect(page.locator(".postTitle:visible")).toHaveCount(13);
  await page.getByRole("button", { name: /인프라와 배포/ }).click();
  await expect(page.locator(".postTitle:visible")).toHaveCount(4);
  await page.locator(".postBook:visible").first().click();
  await expect(page.locator("h1")).toHaveText("RE-VERSE");
  await page.goBack();
  await expect(page.locator(".postTitle:visible")).toHaveCount(4);
});
test("legacy blog reader keeps encoded URLs and original links", async ({
  page,
}) => {
  await page.route("https://blog.kancho.co/**", (r) =>
    r.fulfill({ body: "test" }),
  );
  await page.goto("/portfolio/?file=related4");
  const link = page.getByRole("link", { name: /Transactional Outbox/ });
  const url = await link.getAttribute("href");
  await link.click();
  await expect(page.locator("iframe")).toHaveAttribute("src", url!);
  await expect(page.getByText("원문 새 창에서 열기 ↗")).toHaveAttribute(
    "href",
    url!,
  );
  await page.getByRole("button", { name: "글 뷰어 닫기" }).click();
  await expect(link).toBeFocused();
});
