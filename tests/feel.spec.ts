import { expect, test } from "@playwright/test";

/* The feel props on their own demo page (/tokens/feel): each one works, and each one switches off. */
test.beforeEach(async ({ page }) => {
  await page.goto("/tokens/feel");
  await page.locator("#feel").scrollIntoViewIfNeeded();
});

const press = (el: Element) => getComputedStyle(el).scale;

test("press feedback, and off", async ({ page }) => {
  const engage = page.getByRole("button", { name: "Engage" });
  await engage.hover();
  await page.mouse.down();
  await expect.poll(() => engage.evaluate(press)).toBe("0.97");
  await page.mouse.up();
  await expect.poll(() => engage.evaluate(press)).toBe("none");
  // Its job takes 900 ms and ends with a pulse of its own: let that pass.
  await page.waitForTimeout(1600);
  await page.getByRole("switch", { name: "Press feedback" }).click();
  await engage.hover();
  await page.mouse.down();
  await page.waitForTimeout(150);
  expect(await engage.evaluate(press)).toBe("none");
  await page.mouse.up();
});

test("a promise drives the spinner and the tick, and the width holds", async ({ page }) => {
  const engage = page.getByRole("button", { name: "Engage" });
  const width = await engage.evaluate((e: HTMLElement) => e.offsetWidth);
  await engage.click();
  await expect(engage).toHaveAttribute("aria-busy", "true");
  await expect(engage.locator(".k-swap[data-on]")).toBeVisible();
  expect(await engage.evaluate((e: HTMLElement) => e.offsetWidth)).toBe(width);
  await expect(engage.locator(".k-swap[data-on]")).toHaveCount(0);
});

test("contents follow the box, and static leaves them alone", async ({ page }) => {
  const engage = page.getByRole("button", { name: "Engage" });
  await page.getByRole("slider").focus();
  await page.keyboard.press("End");
  await expect(engage).toHaveCSS("--k-scale", "2.105");
  await page.getByText("Static", { exact: true }).click();
  await expect(engage).toHaveCSS("--k-scale", "");
});

test("a scroll area stretches at its edge and returns, and off stops dead", async ({ page }) => {
  const list = page.getByRole("list", { name: /Nostromo/ });
  const pull = async () => {
    await list.hover();
    await list.evaluate((e) => { e.scrollTop = 0; });
    await page.waitForTimeout(250);
    let most = 0;
    for (let i = 0; i < 30; i++) {
      await page.mouse.wheel(0, 60);
      await page.waitForTimeout(16);
      most = Math.max(most, await list.evaluate((e) => Math.abs(parseFloat((e.lastElementChild as HTMLElement).style.translate.split(" ")[1] ?? "0"))));
    }
    await page.waitForTimeout(600);
    expect(await list.evaluate((e) => (e.lastElementChild as HTMLElement).style.translate)).toBe("");
    return most;
  };
  expect(await pull()).toBeGreaterThan(20);
  await page.getByRole("switch", { name: "Rubber band" }).click();
  expect(await pull()).toBe(0);
});

test("reduced motion removes the press", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto("/tokens/feel");
  const engage = page.getByRole("button", { name: "Engage" });
  await engage.hover();
  await page.mouse.down();
  await page.waitForTimeout(150);
  expect(await engage.evaluate(press)).toBe("none");
  await page.close();
});

test("the playground resizes, recolours and reports the props", async ({ page }) => {
  await page.goto("/buttons/button");
  const bar = page.getByRole("group", { name: "Button playground", exact: true });
  await bar.scrollIntoViewIfNeeded();
  const button = page.locator("#button").getByRole("button", { name: "Engage hyperdrive" });
  const height = bar.getByRole("slider", { name: "Height" });
  await height.focus();
  for (let i = 0; i < 8; i++) await page.keyboard.press("ArrowRight");
  await expect(button).toHaveCSS("height", "72px");
  await expect.poll(() => button.evaluate((e) => Number(e.style.getPropertyValue("--k-scale")))).toBeCloseTo(1.65, 1);
  await bar.getByText("Static", { exact: true }).click();
  await expect.poll(() => button.evaluate((e) => e.style.getPropertyValue("--k-scale"))).toBe("");
  await expect(bar.locator("code")).toHaveText('<Button className="h-[72px]!" scale="static" />');

  const grip = page.getByRole("slider", { name: "Width of the Button preview" });
  const frame = grip.locator("..");
  const before = (await frame.boundingBox())!.width;
  await grip.scrollIntoViewIfNeeded();
  const at = (await grip.boundingBox())!;
  await page.mouse.move(at.x + 12, at.y + 30);
  await page.mouse.down();
  await page.mouse.move(at.x - 188, at.y + 30, { steps: 5 });
  await page.mouse.up();
  expect(before - (await frame.boundingBox())!.width).toBeCloseTo(200, -1);
  await bar.getByRole("button", { name: "Reset the playground" }).click();
  await expect(button).toHaveCSS("height", "40px");
});

test("a zoomed slider still follows the pointer", async ({ page }) => {
  await page.goto("/choice-controls/slider");
  const bar = page.getByRole("group", { name: "Slider playground", exact: true });
  await bar.scrollIntoViewIfNeeded();
  await bar.getByRole("slider").first().focus();
  for (let i = 0; i < 10; i++) await page.keyboard.press("ArrowRight");
  const thumb = bar.locator("xpath=preceding-sibling::div").getByRole("slider").first();
  await thumb.scrollIntoViewIfNeeded();
  const a = (await thumb.boundingBox())!;
  const x = a.x + a.width / 2, y = a.y + a.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 60, y, { steps: 6 });
  const b = (await thumb.boundingBox())!;
  expect(Math.abs(b.x + b.width / 2 - (x - 60))).toBeLessThan(6);
  await page.mouse.up();
});

test("text stays inside the button whatever its shape", async ({ page }) => {
  const grip = page.getByRole("button", { name: /Resize both/ });
  await grip.scrollIntoViewIfNeeded();
  const at = (await grip.boundingBox())!;
  const x = at.x + 20, y = at.y + 20;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (const [dx, dy] of [[0, 48], [-46, 48], [-164, 48], [-164, -44], [100, 48]]) {
    await page.mouse.move(x + dx, y + dy, { steps: 8 });
    await page.waitForTimeout(80);
    const gap = await page.getByRole("button", { name: "Make it so" }).first().evaluate((e) => {
      const box = e.getBoundingClientRect(), text = e.firstElementChild!.getBoundingClientRect();
      return Math.min(text.left - box.left, box.right - text.right, text.top - box.top, box.bottom - text.bottom);
    });
    expect(gap).toBeGreaterThan(1);
  }
  await page.mouse.up();
});

test("line chart labels sit under their points", async ({ page }) => {
  await page.goto("/charts/line-chart");
  const label = page.locator("#line-chart").locator("[aria-hidden] > span", { hasText: /^Day 7$/ }).first();
  await label.scrollIntoViewIfNeeded();
  const off = await label.evaluate((e) => {
    const r = e.getBoundingClientRect(), row = e.parentElement!.getBoundingClientRect();
    return (r.left + r.width / 2 - row.left) / row.width - 6 / 11;
  });
  expect(Math.abs(off)).toBeLessThan(0.005);
});
