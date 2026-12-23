import type { Metadata } from "next";
import { DailyCardExperience } from "@/components/DailyCardExperience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Carta Diária | ${siteConfig.brandName}`,
  description: `Escolha uma carta do leque e receba a mensagem simbólica do seu dia em ${siteConfig.brandName}.`,
};

export default function CartaDiariaPage() {
  return (
    <>
      <Header />
      <DailyCardExperience />
      <Footer />
    </>
  );
}
