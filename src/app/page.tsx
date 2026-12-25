import type { Metadata } from "next";
import { DICTIONARIES } from "@/content/site";
import { SitePage } from "@/components/SitePage";

const dict = DICTIONARIES.bg;

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: {
    canonical: "/",
    languages: {
      bg: "/",
      en: "/en",
    },
  },
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    locale: "bg_BG",
    type: "website",
  },
};

export default function HomeBgPage() {
  return <SitePage dict={dict} />;
}
