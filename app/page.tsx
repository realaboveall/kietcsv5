import FixedHeader from "@/components/FixedHeader";
import Hero from "@/components/Hero";
import ImpactStats from "@/components/ImpactStats";
import Footer from "@/components/Footer";
import Description from "@/components/Coe";
import ResearchData from "@/components/ResearchData";
import DeansMessage from "@/components/DeansMessage";

export default function Home() {
  return (
    <main className="w-full relative bg-[#f6f7f8]">
      <FixedHeader />
      <Hero />
      <ImpactStats />
      <Description />
      <ResearchData />
      <DeansMessage />
      <Footer />
    </main>
  );
}
