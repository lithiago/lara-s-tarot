import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Leituras de Tarot & Baralho Cigano | ${siteConfig.brandName}`,
  description: `Conheça as leituras individuais de Tarot e Baralho Cigano com ${siteConfig.tarologistName} e combine sua tiragem pelo WhatsApp.`,
};

export default function LeiturasPage() {
  return (
    <>
      <Header />
      <main className="bg-celestial-field flex-1">
        <ServiceShowcase />
      </main>
      <Footer />
    </>
  );
}
