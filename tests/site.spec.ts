import { expect, test } from "@playwright/test";

test("navigation and page titles", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Hi, I am Andrey." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "CV" }).click();
  await expect(page).toHaveTitle("CV · Andrey Parfenov");
  await expect(page.getByRole("heading", { name: "Skills" })).toBeVisible();
  await expect(page.getByRole("navigation").getByRole("link")).toHaveText([
    "Home",
    "CV",
  ]);
  await page.goto("/projects");
  await expect(page).toHaveTitle("Not Found · Andrey Parfenov");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveTitle("Andrey Parfenov");
});

test("the service worker provides routes and icons offline", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.goto("/cv");
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  const icons = await page.evaluate(async () => {
    const manifest = await (await fetch("/manifest.webmanifest")).json();
    const sources = [
      "/favicon.svg",
      ...manifest.icons.map((icon: { src: string }) => icon.src),
    ];
    return Promise.all(
      sources.map(async (src) => {
        const image = new Image();
        image.src = src;
        await image.decode();
        return [image.naturalWidth, image.naturalHeight];
      }),
    );
  });
  expect(icons).toEqual([
    [48, 46],
    [192, 192],
    [512, 512],
    [512, 512],
  ]);
});

test("CV presents the work history on mobile and in print", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/cv");
  const cv = page.getByRole("main").getByRole("article");
  await expect(
    cv.getByRole("heading", { name: "Andrey Parfenov" }),
  ).toBeVisible();
  await expect(cv.getByRole("listitem")).toHaveCount(5);
  await expect(cv.getByRole("heading", { name: "VKontakte" })).toBeVisible();
  await expect(cv.getByText("April 2022 – Present")).toBeVisible();
  await expect(
    cv.getByRole("heading", { name: "Software Engineering" }),
  ).toBeVisible();
  await expect(cv.getByText(/TypeScript/)).toBeVisible();
  await expect(cv.getByText("Go (Golang)", { exact: false })).toBeVisible();
  await expect(cv.getByText("Artificial intelligence (AI)")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
  const print = cv.getByRole("button", { name: "Print CV" });
  await expect(print).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(print).toBeHidden();
  await expect(page.locator("nav")).toBeHidden();
  await expect(cv.getByText("Seventest")).toBeVisible();
});

test("language switch keeps the current URL and persists across routes and reloads", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/cv?from=home#profile");
  const english = page.getByRole("button", { name: "English" });
  const russian = page.getByRole("button", { name: "Русский" });
  await expect(english).toHaveAttribute("aria-pressed", "true");
  await russian.press("Enter");
  await expect(page).toHaveURL("/cv?from=home#profile");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(russian).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveTitle("Резюме · Андрей Парфенов");
  await expect(
    page.getByRole("heading", { name: "Андрей Парфенов" }),
  ).toBeVisible();
  await expect(page.getByText("Апрель 2022 — настоящее время")).toBeVisible();
  await expect(page.getByRole("button", { name: "Распечатать" })).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Опыт работы" }),
  ).toBeVisible();
  await expect(page.getByText("Go (Golang)")).toBeVisible();
  await expect(page.getByText("Искусственный интеллект (ИИ)")).toBeVisible();
  await expect(page.getByRole("navigation").getByRole("link")).toHaveText([
    "Главная",
    "Резюме",
  ]);
  await page.getByRole("link", { name: "Главная" }).click();
  await expect(
    page.getByRole("heading", { name: "Привет, я Андрей." }),
  ).toBeVisible();
  await page.goto("/missing");
  await expect(
    page.getByRole("heading", { name: "Страница не найдена" }),
  ).toBeVisible();
  await english.click();
  await expect(page).toHaveTitle("Not Found · Andrey Parfenov");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("language can change with browser storage disabled", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Русский" }).click();
  await expect(page).toHaveTitle("Андрей Парфенов");
});
