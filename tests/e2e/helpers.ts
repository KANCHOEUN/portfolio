import { type Page } from "@playwright/test";

export async function mockExternalContent(page: Page) {
  await page.route(
    /^https?:\/\/(?!127\.0\.0\.1(?::|\/)|localhost(?::|\/))/,
    (route) => {
      if (route.request().resourceType() === "document")
        return route.fulfill({
          contentType: "text/html",
          body: '<html lang="ko"><body>테스트 글 본문</body></html>',
        });
      return route.fulfill({ status: 204, body: "" });
    },
  );
}
