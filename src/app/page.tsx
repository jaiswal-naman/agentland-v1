import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import StatStrip from "@/components/stat-strip";
import HowItWorks from "@/components/how-it-works";
import Platform from "@/components/platform";
import Features from "@/components/features";
import FreeAudit from "@/components/free-audit";
import Founder from "@/components/founder";
import CTA from "@/components/cta";
import FAQ from "@/components/faq";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <StatStrip />
        <HowItWorks />
        <Platform />
        <Features />
        <FreeAudit />
        <Founder />
        <CTA />
        <FAQ />
      </main>
      <footer className="border-t border-white/[0.06] py-8 px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="text-sm font-bold tracking-tight text-[#EDEDED]">
            <span className="text-[#6366F1]">●</span> AgentLand
          </div>
          <p className="text-xs text-[#444]">
            © 2026 AgentLand · YC Startup School &apos;26
          </p>
        </div>
      </footer>
    </>
  );
}
