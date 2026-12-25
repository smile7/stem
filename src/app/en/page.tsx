import type { Metadata } from "next";
import { DICTIONARIES } from "@/content/site";
import { SitePage } from "@/components/SitePage";

const dict = DICTIONARIES.en;

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: {
    canonical: "/en",
    languages: {
      bg: "/",
      en: "/en",
    },
  },
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    locale: "en_US",
    type: "website",
  },
};

export default function HomeEnPage() {
  return <SitePage dict={dict} />;
}
