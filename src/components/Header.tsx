"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { copy } from "@/content/translations";

const NAV_IDS = ["about", "work", "capabilities", "services", "process", "experience", "contact"];

export default function Header({ language }: { language: "fa" | "en" }) {
  const t = copy[language];
  const isFa = language === "fa";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.lang = t.locale;
    document.documentElement.dir = t.direction;
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll<HTMLAnchorElement>(".primary-nav a").forEach((anchor) => {
          anchor.classList.toggle("is-active", anchor.hash === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [t.locale, t.direction]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return <header className="site-header">
    <a className="wordmark" href="#top"><span className="wordmark-symbol">S<span>.</span></span><span className="wordmark-name">{isFa ? "استراتژی / اجرا" : "STRATEGY / EXECUTION"}</span></a>
    <nav className={`primary-nav ${menuOpen ? "nav-open" : ""}`} aria-label={isFa ? "ناوبری اصلی" : "Main navigation"}>
      {[...t.nav.slice(0, 3), isFa ? "خدمات تیم" : "Team services", ...t.nav.slice(3)].map((label, index) => <a key={NAV_IDS[index]} href={`#${NAV_IDS[index]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<Link className="nav-blog-link" href="/blog" onClick={() => setMenuOpen(false)}>{isFa ? "مجله" : "Journal"}<span aria-hidden>↗</span></Link>
    </nav>
    <div className="header-controls"><a className="language-switch" href={`/?lang=${isFa ? "en" : "fa"}`} aria-label={isFa ? "EN — switch language to English" : "فا — تغییر زبان به فارسی"}>{t.language}</a><button ref={menuButtonRef} className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? (isFa ? "بستن منو" : "Close menu") : (isFa ? "باز کردن منو" : "Open menu")}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button></div>
  </header>;
}
