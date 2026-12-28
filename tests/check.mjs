import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: process.env.BROWSER || "msedge",
});
const base = "http://127.0.0.1:3210";
const page = await browser.newPage({ reducedMotion: "reduce" });
const failures = [],
  urls = new Set(),
  ids = new Map();
page.on("pageerror", (e) => failures.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400 && !r.url().includes("no-such-project"))
    failures.push(r.url());
});
fs.mkdirSync("test-results", { recursive: true });
try {
  await page.goto(base);
  for (const selector of [
    ".proof-hero h1",
    ".case-strip a",
    ".ds-grid a",
    "#how h2",
    "#path h2",
    "#contact h2",
  ]) {
    assert.ok(await page.locator(selector).count(), selector + " is missing");
  }
  await page.goto(base + "/work");
  const paths = [
    "/",
    "/work",
    "/about",
    "/expertise",
    ...new Set(
      await page
        .locator('a[href^="/work/"]')
        .evaluateAll((a) => a.map((x) => x.pathname)),
    ),
  ];
  assert.equal(paths.length, 17);
  for (const path of paths) {
    const resp = await page.goto(base + path);
    assert.equal(resp.status(), 200);
    assert.equal(await page.locator(".placeholder").count(), path === "/work/orbion-ai" ? 1 : 0);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    assert.equal(await page.locator("h1").count(), 1);
    ids.set(
      path,
      await page.locator("[id]").evaluateAll((a) => a.map((x) => x.id)),
    );
    for (const url of await page
      .locator("a")
      .evaluateAll((a) => a.map((x) => x.href)))
      urls.add(url);
    for (const width of [1440, 1024, 768, 375]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(async () => {
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        await Promise.all([...document.images].map(image => image.decode()));
      });
      if (path === "/work" && width === 1440)
        await page.locator(".wk-grid").screenshot({ path: "test-results/gallery.png" });
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        failures.push([path, width]);
      if (path === "/" || (path === paths[4] && width === 1440))
        await page.screenshot({
          path:
            "test-results/" +
            (path === "/" ? "home" : "project") +
            width +
            ".png",
        });
    }
    console.log(path);
  }
  for (const href of urls) {
    const u = new URL(href);
    if (
      u.origin === base &&
      (!ids.has(u.pathname) ||
        (u.hash && !ids.get(u.pathname).includes(u.hash.slice(1))))
    )
      failures.push(href);
  }
  await page.goto(base);
  await page.setViewportSize({ width: 375, height: 900 });
  await page.waitForTimeout(450);
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.className),
    "skip",
  );
  const menu = page.getByRole("button", { name: /Menu/ });
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent),
    "Work",
  );
  await page.keyboard.press("Escape");
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  await menu.click();
  await page.locator("#site-menu nav a").first().click();
  await page.waitForURL(base + "/work");
  for (const [name, count] of [
    ["Mobile", 5],
    ["Websites", 8],
    ["All", 13],
  ]) {
    await page
      .getByRole("button", { name: new RegExp("^" + name + "( |\\d|$)") })
      .click();
    assert.equal(await page.locator(".wk-grid a").count(), count);
  }
  await page.goto(base + "/expertise");
  const phases = page.locator(".xp-phase-trigger");
  let steps = 0;
  for (let i = 0; i < (await phases.count()); i++) {
    const phase = phases.nth(i);
    if ((await phase.getAttribute("aria-expanded")) !== "true") {
      await phase.focus();
      await page.keyboard.press("Enter");
    }
    assert.equal(await phase.getAttribute("aria-expanded"), "true");
    steps += await page.locator(".xp-step-list li").count();
  }
  assert.equal(steps, 19);
  assert.equal((await page.goto(base + "/work/no-such-project")).status(), 404);
  assert.deepEqual(failures, []);
  console.log(
    "Passed 68 layouts, anchors, keyboard, filters, steps, image decoding and 404",
  );
} finally {
  await browser.close();
}
