import { readFile } from "node:fs/promises";

for (const file of [".impeccable/review/lighthouse-mobile.json", ".impeccable/review/lighthouse-desktop.json"]) {
  const report = JSON.parse(await readFile(file, "utf8"));
  const categories = Object.fromEntries(Object.entries(report.categories).map(([key, category]) => [key, Math.round(category.score * 100)]));
  const metricIds = ["first-contentful-paint", "largest-contentful-paint", "speed-index", "total-blocking-time", "cumulative-layout-shift", "interactive"];
  const metrics = Object.fromEntries(metricIds.map((id) => [id, report.audits[id]?.displayValue ?? report.audits[id]?.numericValue ?? null]));
  const issues = Object.values(report.audits).filter((audit) => audit.score !== null && audit.score < 1 && audit.details?.type !== "opportunity").map((audit) => ({ id: audit.id, title: audit.title, score: audit.score, display: audit.displayValue })).slice(0, 12);
  const seoIds = new Set(report.categories.seo.auditRefs.map((reference) => reference.id));
  const seoIssues = Object.values(report.audits).filter((audit) => seoIds.has(audit.id) && audit.score !== null && audit.score < 1).map((audit) => ({ id: audit.id, title: audit.title, score: audit.score, display: audit.displayValue, description: audit.description }));
  console.log(JSON.stringify({ file, url: report.finalDisplayedUrl, categories, metrics, issues, seoIssues }, null, 2));
}
