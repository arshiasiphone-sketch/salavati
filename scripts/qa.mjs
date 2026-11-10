import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const failures = [];
const consoleErrors = [];
const badResponses = [];
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const page = await context.newPage();
page.on("pageerror", (error) => failures.push(`pageerror: ${error.message}`));
page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(`${message.text()} @ ${JSON.stringify(message.location())}`); });
page.on("requestfailed", (request) => badResponses.push(`requestfailed ${request.url()} ${request.failure()?.errorText}`));
page.on("response", (response) => { if (response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`); });
await page.emulateMedia({ reducedMotion: "reduce" });

const widths = [1920, 1440, 1024, 768, 390, 360];
for (const width of widths) {
  await page.setViewportSize({ width, height: width < 500 ? 844 : 960 });
  for (const language of ["fa", "en"]) {
    const response = await page.goto(`http://localhost:3000/?lang=${language}`, { waitUntil: "networkidle" });
    if (response?.status() !== 200) failures.push(`${width}px ${language} status ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    const state = await page.evaluate(() => ({
      width: window.innerWidth, documentWidth: document.documentElement.scrollWidth,
      lang: document.documentElement.lang, dir: document.documentElement.dir,
      h1: document.querySelector("h1")?.innerText, sections: document.querySelectorAll("main section").length,
      navCount: document.querySelectorAll(".primary-nav a").length,
    }));
    if (state.documentWidth > state.width + 1) failures.push(`${width}px ${language} horizontal overflow ${state.documentWidth}`);
    if (state.sections < 6 || state.navCount !== 8) failures.push(`${width}px ${language} missing content/navigation`);
    if (state.dir !== (language === "fa" ? "rtl" : "ltr")) failures.push(`${width}px ${language} document dir ${state.dir}`);
    if (width === 390 && language === "fa") await page.screenshot({ path: ".impeccable/review/mobile-viewport.png", fullPage: false });
    if (width === 1440 && language === "fa") await page.screenshot({ path: ".impeccable/review/desktop-viewport.png", fullPage: false });
    if (width === 1440 && language === "en") await page.screenshot({ path: ".impeccable/review/english-desktop.png", fullPage: false });
    if (width === 768 && language === "fa") await page.screenshot({ path: ".impeccable/review/tablet-768.png", fullPage: false });
    if (width === 1440 && language === "fa") await page.screenshot({ path: ".impeccable/review/desktop.png", fullPage: true });
    if (width === 390 && language === "fa") await page.screenshot({ path: ".impeccable/review/mobile.png", fullPage: true });
    if (width === 1920 && language === "fa") await page.screenshot({ path: ".impeccable/review/desktop-1920.png", fullPage: false });
    if (width === 1024 && language === "fa") await page.screenshot({ path: ".impeccable/review/tablet-1024.png", fullPage: false });
    if (width === 768 && language === "fa") await page.screenshot({ path: ".impeccable/review/tablet-768.png", fullPage: false });
    if (width === 360 && language === "fa") await page.screenshot({ path: ".impeccable/review/mobile-360.png", fullPage: false });
  }
}

await page.setViewportSize({ width: 1440, height: 960 });
await page.goto("http://localhost:3000/?lang=fa", { waitUntil: "networkidle" });
const galleryFrames = page.locator("[data-gallery-frame]");
if (await galleryFrames.count() !== 5) failures.push(`gallery frame count ${await galleryFrames.count()} (expected 5)`);
for (let index = 0; index < await galleryFrames.count(); index++) {
  const frame = galleryFrames.nth(index);
  await frame.scrollIntoViewIfNeeded();
  const image = frame.locator("img.gallery-image");
  try { await image.evaluate((element) => element.decode()); } catch { failures.push(`gallery image ${index + 1} failed to decode: ${await image.getAttribute("src")}`); }
  if (await image.evaluate((element) => element.naturalWidth) < 1) failures.push(`gallery image ${index + 1} has zero naturalWidth`);
}

await page.locator(".gallery-frame-1 .gallery-frame-trigger").click();
await page.waitForFunction(() => document.querySelector(".gallery-lightbox")?.open === true);
if (await page.locator(".lightbox-bottomline h3").innerText() !== "روایت در نور") failures.push("gallery lightbox did not show selected frame");
await page.getByRole("button", { name: "تصویر بعدی" }).click();
if (await page.locator(".lightbox-bottomline h3").innerText() !== "جزئیات، زبان برند") failures.push("gallery lightbox next control did not change frame");
await page.keyboard.press("Escape");
await page.waitForFunction(() => document.querySelector(".gallery-lightbox")?.open === false);
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3000/?lang=fa", { waitUntil: "networkidle" });
await page.locator(".menu-toggle").click();
if (!(await page.locator('.primary-nav a[href="#work"]').isVisible())) failures.push("mobile nav did not open");
await page.locator('.primary-nav a[href="#work"]').click();
if (await page.locator(".menu-toggle").getAttribute("aria-expanded") !== "false") failures.push("mobile nav did not close after selection");

await page.setViewportSize({ width: 768, height: 960 });
await page.goto("http://localhost:3000/?lang=fa", { waitUntil: "networkidle" });
await page.locator(".menu-toggle").click();
if (!(await page.locator('.primary-nav a[href="#work"]').isVisible())) failures.push("tablet nav did not open at 768px");
await page.keyboard.press("Escape");
if (await page.locator(".menu-toggle").getAttribute("aria-expanded") !== "false") failures.push("tablet nav did not close on Escape");
if (!(await page.locator(".menu-toggle").evaluate((button) => button === document.activeElement))) failures.push("Escape did not return focus to menu button");

const accessibility = [];
for (const [width, language] of [[1440, "fa"], [1440, "en"], [390, "fa"]]) {
  await page.setViewportSize({ width, height: width < 500 ? 844 : 960 });
  await page.goto(`http://localhost:3000/?lang=${language}`, { waitUntil: "networkidle" });
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  accessibility.push(...results.violations.map((violation) => ({ impact: violation.impact, id: violation.id, description: violation.description, targets: violation.nodes.slice(0, 5).map((node) => node.target) })));
}
for (const violation of accessibility) if (["critical", "serious"].includes(violation.impact)) failures.push(`a11y ${violation.impact}: ${violation.id} ${JSON.stringify(violation.targets)}`);

await page.emulateMedia({ reducedMotion: "no-preference" });
await page.setViewportSize({ width: 1440, height: 960 });
await page.goto("http://localhost:3000/?lang=fa", { waitUntil: "networkidle" });
if (!(await page.locator(".portfolio").evaluate((root) => root.classList.contains("motion-ready")))) failures.push("motion-ready class missing when motion is allowed");
if (!(await page.locator(".hero-title-line").first().evaluate((element) => getComputedStyle(element).animationName === "strategic-rise-in"))) failures.push("CSS hero entrance animation missing");
await page.locator("#process").scrollIntoViewIfNeeded();
try {
  await page.waitForFunction(() => Boolean(document.querySelector(".process-path")?.getAttribute("style")?.includes("stroke-dasharray")), { timeout: 8000 });
} catch { failures.push("GSAP scroll path was not initialized after first scroll"); }
const heroMark = page.locator(".orbital-mark svg");
const markAtProcess = await heroMark.evaluate((element) => getComputedStyle(element).transform);
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await page.waitForTimeout(350);
const markAtHero = await heroMark.evaluate((element) => getComputedStyle(element).transform);
if (markAtHero === markAtProcess) failures.push("hero orbital mark did not respond to scroll progress");
for (let index = 0; index < await page.locator("[data-gallery-frame]").count(); index++) {
  const frame = page.locator("[data-gallery-frame]").nth(index);
  await frame.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const visible = await frame.evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity) > 0.98);
  if (!visible) failures.push(`gallery frame ${index + 1} remained hidden after entering viewport`);
}
await page.emulateMedia({ reducedMotion: "reduce" });

await page.addInitScript(() => { window.__printInvoked = false; window.print = () => { window.__printInvoked = true; }; });
const cv = await page.goto("http://localhost:3000/cv?lang=en", { waitUntil: "networkidle" });
if (cv?.status() !== 200) failures.push(`CV status ${cv?.status()}`);
await page.getByRole("button", { name: "Print / Save PDF" }).click();
if (!(await page.evaluate(() => window.__printInvoked))) failures.push("print button did not call window.print");
await page.emulateMedia({ media: "print" });
if (await page.locator(".cv-actions").evaluate((el) => getComputedStyle(el).display) !== "none") failures.push("print stylesheet leaves CV controls visible");

await page.goto("http://localhost:3000/robots.txt");
const robots = await page.locator("body").innerText();
if (!robots.includes("Disallow: /")) failures.push("robots should stay disallowed until production origin configured");
for (const asset of ["/favicon.ico", "/icon.svg", "/opengraph-image"]) {
  const response = await page.goto(`http://localhost:3000${asset}`, { waitUntil: "networkidle" });
  if (response?.status() !== 200) failures.push(`${asset} status ${response?.status()}`);
}
await browser.close();

console.log(JSON.stringify({ viewportWidths: widths, languages: ["fa", "en"], screenshots: 8, accessibilityViolations: accessibility, failures, consoleErrors, badResponses }, null, 2));
if (failures.length) process.exit(1);

