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
  assert.equal(await page.locator(".canvas-frame, .hero .visitor, .hero .designer").count(), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".hero h1 em")).animationName === "word-rise");
  for (const selector of ["#selected h2", ".feature .preview", ".gallery a", ".row", ".split h2", "#contact h2"]) {
    const target = page.locator(selector).first();
    await target.evaluate(el => el.scrollIntoView({behavior:"instant",block:"center"}));
    await page.waitForFunction(s => document.querySelector(s).getAnimations({subtree:true}).length > 0, selector, {timeout:3000});
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => !document.querySelector("#contact h2").getAnimations({subtree:true}).length);
  assert.equal(await page.locator(".hero h1 em").evaluate(el => getComputedStyle(el).animationName), "none");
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
        await page.locator(".gallery").screenshot({ path: "test-results/gallery.png" });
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
  await page.locator("header nav a").first().click();
  await page.waitForURL(base + "/work");
  for (const [name, count] of [
    ["Mobile", 5],
    ["Websites", 8],
    ["All", 13],
  ]) {
    await page.getByRole("button", { name, exact: true }).click();
    assert.equal(await page.locator('a[href^="/work/"]').count(), count);
  }
  await page.goto(base + "/expertise");
  for (const s of await page.locator("summary").all()) {
    await s.focus();
    await page.keyboard.press("Enter");
  }
  assert.equal(await page.locator("details[open] li").count(), 19);
  assert.equal((await page.goto(base + "/work/no-such-project")).status(), 404);
  assert.deepEqual(failures, []);
  console.log(
    "Passed 68 layouts, anchors, keyboard, filters, steps, image decoding and 404",
  );
} finally {
  await browser.close();
}
