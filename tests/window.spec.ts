import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open info window" }).click();
});

test("keyboard movement, resizing, Escape and focus restoration", async ({
  page,
}) => {
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await dialog.getByRole("button", { name: /Move window/ }).press("ArrowRight");
  await dialog.getByRole("button", { name: /Resize top/ }).press("ArrowDown");
  await expect(dialog).toHaveCSS("height", "190px");
  expect(await dialog.boundingBox()).toMatchObject({ x: 90, y: 90 });
  await page.getByRole("link", { name: "Home" }).focus();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Open info window" }),
  ).toBeFocused();
});

test("captures pointer movement outside the handle and stops on release", async ({
  page,
}) => {
  const dialog = page.getByRole("dialog");
  await page.mouse.move(280, 280);
  await page.mouse.down();
  await page.mouse.move(650, 380);
  await page.mouse.up();
  await page.mouse.move(740, 600);
  await expect(dialog).toHaveCSS("height", "300px");
  await dialog.getByRole("button", { name: /Move window/ }).hover();
  await page.mouse.down();
  await page.mouse.move(0, 0);
  await page.mouse.up();
  expect(await dialog.boundingBox()).toMatchObject({ x: 0, y: 0 });
  await page.setViewportSize({ width: 320, height: 240 });
  await expect(dialog).toHaveCSS("width", "320px");
  await expect(dialog).toHaveCSS("height", "240px");
});

test.describe("phone", () => {
  test.use({
    viewport: { width: 375, height: 640 },
    hasTouch: true,
    isMobile: true,
  });
  test("opens in bounds and closes by touch", async ({ page }) => {
    const dialog = page.getByRole("dialog");
    expect(await dialog.boundingBox()).toMatchObject({ x: 0, width: 375 });
    const close = dialog.getByRole("button", { name: "Close" });
    await expect(close).toBeInViewport({ ratio: 1 });
    await close.tap();
    await expect(dialog).toHaveCount(0);
  });
});

test("switching language translates an open info window", async ({ page }) => {
  await page.getByRole("button", { name: "Русский" }).click();
  const dialog = page.getByRole("dialog", { name: "Личный сайт" });
  await expect(dialog).toContainText("Сайт создан с помощью Preact");
  await dialog.getByRole("button", { name: "Закрыть" }).click();
  await expect(
    page.getByRole("button", { name: "Открыть окно с информацией" }),
  ).toBeFocused();
});
