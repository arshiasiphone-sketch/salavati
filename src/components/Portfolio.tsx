import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { copy } from "@/content/translations";
import Header from "@/components/Header";
import ReadingProgress from "@/components/ReadingProgress";
import PortfolioMotion from "@/components/PortfolioMotion";
import ProjectArtwork from "@/components/ProjectArtwork";
import ParallaxGallery from "@/components/ParallaxGallery";
import SoftwareServices from "@/components/SoftwareServices";

type Language = "fa" | "en";

export default function Portfolio({ language }: { language: Language }) {
  const t = copy[language];
  const isFa = language === "fa";
  const verifiedExperience = [profile.employer, profile.jobTitle, profile.employmentType, profile.dates].filter((value) => !value.startsWith("[") && value.trim().length > 0);

  return <main className={`portfolio ${isFa ? "is-fa" : "is-en"}`} lang={t.locale} dir={t.direction}>
    <a className="skip-link" href="#about">{t.skip}</a>
    <ReadingProgress direction={t.direction}/>
    <Header language={language}/>
    <PortfolioMotion language={language}/>

    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="hero-kicker"><span className="live-dot"/>{isFa ? "استراتژی برند · بازاریابی · عملیات محتوا" : "BRAND STRATEGY · MARKETING · CONTENT OPERATIONS"}</p>
        <h1 id="hero-title" className="hero-title"><span className="hero-title-line">{t.heroLead}</span><span className="hero-title-line hero-title-accent">{t.heroSecond}</span></h1>
        <p className="hero-description">{t.heroSub}</p>
        <div className="hero-actions"><a className="button-primary" href="#work">{t.explore}<ArrowDownLeft size={17} aria-hidden="true"/></a><span className="hero-caption">{isFa ? "تفکر سیستمی / اجرای دقیق" : "SYSTEMS THINKING / PRECISE EXECUTION"}</span></div>
      </div>
      <div className="hero-visual" aria-hidden="true"><div className="orbital-mark"><svg viewBox="0 0 520 520"><circle className="orbital-ring ring-one" cx="260" cy="260" r="190"/><circle className="orbital-ring ring-two" cx="260" cy="260" r="142"/><ellipse className="orbital-ellipse" cx="260" cy="260" rx="220" ry="82" transform="rotate(-42 260 260)"/><ellipse className="orbital-ellipse ellipse-two" cx="260" cy="260" rx="220" ry="82" transform="rotate(42 260 260)"/><path className="orbital-axis" d="M260 35V485M35 260H485M101 101L419 419M419 101L101 419"/><circle className="orbital-core" cx="260" cy="260" r="54"/><circle className="orbital-core-inner" cx="260" cy="260" r="20"/><circle className="orbital-node" cx="260" cy="70" r="5"/><circle className="orbital-node" cx="450" cy="260" r="4"/><circle className="orbital-node" cx="260" cy="450" r="5"/><circle className="orbital-node" cx="70" cy="260" r="4"/></svg></div><span className="visual-index">FIG. 01 — STRATEGY IN MOTION</span></div>
      <div className="hero-bottom"><span dir="ltr">01 / 06</span><span>{isFa ? "از شناخت تا ساخت" : "FROM INSIGHT TO MAKING"}</span><a href="#about" aria-label={isFa ? "رفتن به معرفی" : "Scroll to introduction"}><ArrowDownLeft size={18}/></a></div>
    </section>

    <section id="about" className="intro-section section-shell" data-reveal><div className="section-heading"><span className="section-index">A —</span><h2>{isFa ? "استراتژی، با دست‌های اجرا." : "Strategy, with hands-on execution."}</h2></div><div className="intro-content"><p className="intro-statement">{isFa ? profile.introFa : profile.introEn}</p><div className="intro-aside"><span className="aside-rule"/><p>{isFa ? profile.philosophyFa : profile.philosophyEn}</p><span className="aside-signature">{profile.name}</span></div></div><div className="intro-foot"><span>{isFa ? "تفکر استراتژیک" : "STRATEGIC THINKING"}</span><span>{isFa ? "روایت برند" : "BRAND NARRATIVE"}</span><span>{isFa ? "اجرای خلاقانه" : "CREATIVE EXECUTION"}</span></div></section>

    <SoftwareServices language={language}/>

    <section id="work" className="work-section section-shell"><div className="section-topline" data-reveal><span className="section-index">C —</span><p>{t.selected}</p></div><div className="work-heading" data-reveal><h2>{t.workTitle}</h2><p>{t.workSub}</p></div>
      <div className="project-list">{projects.map((project, index) => <article className={`project project-${project.id}`} key={project.id} data-reveal>
        <div className="project-visual"><ProjectArtwork id={project.id} language={language}/><span className="project-number">0{index+1}</span><span className="project-visual-caption">{project.id.toUpperCase()} / {isFa ? "طرح مفهومی" : "CONCEPTUAL STUDY"}</span></div>
        <div className="project-detail"><div className="project-meta"><span>{isFa ? project.categoryFa : project.categoryEn}</span><span className={`status status-${project.status}`}><i/>{project.status === "ongoing" ? t.ongoing : t.recurring}</span></div><h3>{project.name}<ArrowUpRight size={24} aria-hidden="true"/></h3><p className="project-summary">{isFa ? project.summaryFa : project.summaryEn}</p>
          <div className="project-subsection"><h4>{t.contribution}</h4><ul>{(isFa ? project.roleFa : project.roleEn).map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div className="project-subsection deliverables"><h4>{t.outputs}</h4><div className="deliverable-list">{(isFa ? project.deliverablesFa : project.deliverablesEn).map((item) => <span key={item}>{item}</span>)}</div></div>
          {project.status === "ongoing" && <p className="project-honesty">{t.honest}</p>}
        </div>
      </article>)}</div>
    </section>

    <ParallaxGallery language={language}/>

    <section id="capabilities" className="capabilities-section section-shell"><div className="capabilities-head" data-reveal><span className="section-index">D —</span><h2>{t.capabilityTitle}</h2></div><div className="capability-groups">{t.groups.map((group,index)=><article className="capability-group" key={group.title} data-reveal><span className="capability-number">0{index+1}</span><h3>{group.title}</h3><ul>{group.items.map((item)=><li key={item}><span>{item}</span><ArrowUpRight size={15} aria-hidden="true"/></li>)}</ul></article>)}</div></section>

    <section id="process" className="process-section section-shell"><div className="process-heading" data-reveal><span className="section-index">E —</span><div><h2>{t.processTitle}</h2><p>{t.processSub}</p></div></div><div className="process-track"><svg className="process-connector" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true"><path className="process-path-base" d="M20 80C120 80 120 20 220 20S320 140 420 140 520 20 620 20 720 140 820 140 920 80 980 80"/><path className="process-path" d="M20 80C120 80 120 20 220 20S320 140 420 140 520 20 620 20 720 140 820 140 920 80 980 80"/></svg><div className="process-steps">{t.steps.map((step,index)=><article className="process-step" key={step.name} data-reveal><span className="step-number">0{index+1}</span><h3>{step.name}</h3><p>{step.desc}</p></article>)}</div></div></section>

    <section id="experience" className="experience-section section-shell"><div className="experience-heading" data-reveal><span className="section-index">F —</span><h2>{t.experienceTitle}</h2></div><div className="experience-entry" data-reveal>{!profile.dates.startsWith("[") && <div className="experience-date">{profile.dates}</div>}<div className="experience-main">{!profile.jobTitle.startsWith("[") && <h3>{profile.jobTitle}</h3>}{!profile.employer.startsWith("[") && <p className="experience-company">{profile.employer}</p>}<p className="experience-description">{verifiedExperience.length ? t.verify : (isFa ? "جزئیات سمت و همکاری پس از تأیید اطلاعات تکمیل می‌شوند." : "Role and employment details will be completed once confirmed.")}</p><div className="experience-tags">{!profile.employmentType.startsWith("[") && <span>{profile.employmentType}</span>}<span>{isFa ? "هورا / احساس اصغری — پروژه‌های جاری" : "Hورا / احساس اصغری — ongoing assignments"}</span></div></div></div></section>

    <footer id="contact" className="contact-section"><div className="contact-orbit" aria-hidden="true"><span/><span/><span/></div><div className="contact-inner section-shell"><span className="section-index">G — {t.contact}</span><h2>{t.closing}</h2><p>{t.contactSub}</p><div className="contact-actions">{profile.email ? <a className="contact-link" href={`mailto:${profile.email}`}>{t.email}<ArrowUpRight size={18}/></a> : <span className="contact-link contact-disabled" aria-disabled="true">{t.email}<small>{isFa ? "نیازمند تکمیل" : "To be added"}</small></span>}{profile.linkedin ? <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">{t.linkedin}<ArrowUpRight size={18}/></a> : <span className="contact-link contact-disabled" aria-disabled="true">{t.linkedin}<small>{isFa ? "نیازمند تکمیل" : "To be added"}</small></span>}<a className="contact-link" href={`/cv?lang=${language}`}>{t.cv}<ArrowUpRight size={18}/></a></div><div className="contact-footer"><a className="footer-wordmark" href="#top">S<span>.</span></a><span>{t.footer}</span><span>© {new Date().getFullYear()} — {profile.name}</span></div></div></footer>
  </main>;
}
