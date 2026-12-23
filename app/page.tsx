import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeHero } from "@/components/HomeHero";
import { HomeReadingsInvite } from "@/components/HomeReadingsInvite";
import { TarologistManifesto } from "@/components/TarologistManifesto";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="bg-celestial-field flex-1">
        <HomeHero />
        <TarologistManifesto />
        <HomeReadingsInvite />
      </main>
      <Footer />
    </>
  );
}
