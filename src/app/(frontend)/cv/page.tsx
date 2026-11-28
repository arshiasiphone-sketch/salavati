import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { copy } from "@/content/translations";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = { title: "CV / Print", robots: { index: false, follow: false } };

export default async function CVPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  const en = lang === "en";
  const t = en ? copy.en : copy.fa;
  const verifiedExperience = [profile.employer, profile.jobTitle, profile.employmentType, profile.dates].filter((value) => !value.startsWith("[") && value.trim().length > 0);
  return <main className="cv-page" lang={t.locale} dir={t.direction}>
    <div className="cv-actions"><a href={`/?lang=${en ? "en" : "fa"}`}>← {en ? "Portfolio" : "بازگشت به وب‌سایت"}</a><PrintButton label={t.print}/></div>
    <header className="cv-header"><p className="eyebrow">{en ? "PROFESSIONAL PROFILE" : "پروفایل حرفه‌ای"}</p><h1>{profile.name}</h1><h2>{en ? profile.titleEn : profile.titleFa}</h2><p>{en ? profile.introEn : profile.introFa}</p></header>
    <section className="cv-section"><h2>{t.selected}</h2>{projects.map((project) => <article key={project.id}><h3>{project.name} <small>{project.status === "ongoing" ? t.ongoing : t.recurring}</small></h3><p>{en ? project.summaryEn : project.summaryFa}</p><ul>{(en ? project.roleEn : project.roleFa).map((item) => <li key={item}>{item}</li>)}</ul></article>)}</section>
    <section className="cv-section"><h2>{t.capabilities}</h2>{t.groups.map((group) => <article key={group.title}><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></article>)}</section>
    <section className="cv-section"><h2>{t.experience}</h2>{verifiedExperience.length > 0 && <p>{verifiedExperience.join(" · ")}</p>}<p>{verifiedExperience.length ? t.verify : (en ? "Role and employment details will be completed once confirmed." : "جزئیات سمت و همکاری پس از تأیید اطلاعات تکمیل می‌شوند.")}</p></section>
    <footer className="cv-footer">{profile.email || (en ? "Contact details pending confirmation" : "اطلاعات تماس نیازمند تکمیل")}</footer>
  </main>;
}
