import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TarotExperience } from "@/components/TarotExperience";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Arcano Anual ${siteConfig.campaignYear} | ${siteConfig.brandName}`,
  description: `Calcule gratuitamente seu Arcano Anual de ${siteConfig.campaignYear} no baralho clássico Rider-Waite-Smith e baixe o card para Stories.`,
};

export default function ArcanoAnualPage() {
  return (
    <>
      <Header />
      <TarotExperience />
      <Footer />
    </>
  );
}
