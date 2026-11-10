import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";
import { profile } from "@/content/profile";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }): Promise<Metadata> {
  const { lang } = await searchParams;
  const en = lang === "en";
  return {
    title: `${profile.name} — ${en ? profile.titleEn : profile.titleFa}`,
    description: en ? profile.introEn : profile.introFa,
    openGraph: { title: `${profile.name} — Strategic Noir`, description: en ? profile.introEn : profile.introFa, locale: en ? "en_US" : "fa_IR" },
  };
}

export default async function Home({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  const language = lang === "en" ? "en" : "fa";
  return <Portfolio language={language} />;
}
