import CaseRail from "@/components/home/CaseRail";
import FinalCTA from "@/components/home/FinalCTA";
import Hero from "@/components/home/Hero";
import IntegrationsStrip from "@/components/home/IntegrationsStrip";
import PricingTeaser from "@/components/home/PricingTeaser";
import ProcessSteps from "@/components/home/ProcessSteps";
import ProofSection from "@/components/home/ProofSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import { beVietnam } from "@/components/home/fonts";
import type { Metadata } from "next";
import { viAlternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: viAlternates("") };

export default function HomePage() {
  return (
    <div className={`${beVietnam.className} sf-home bg-dark-bg`}>
      <Hero />
      <ProofSection />
      <ServicesGrid />
      <IntegrationsStrip />
      <ProcessSteps />
      <CaseRail />
      <PricingTeaser />
      <FinalCTA />
    </div>
  );
}
