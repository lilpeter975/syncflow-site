import { beVietnam } from "@/components/home/fonts";
import HeroEn from "./HeroEn";
import { CaseRailEn, FinalCTAEn, PricingTeaserEn } from "./SectionsEn2";
import { IntegrationsStripEn, ProcessStepsEn, ProofSectionEn, ServicesGridEn } from "./SectionsEn";

export default function HomeEn() {
  return (
    <div className={`${beVietnam.className} sf-home bg-dark-bg`}>
      <HeroEn />
      <ProofSectionEn />
      <ServicesGridEn />
      <IntegrationsStripEn />
      <ProcessStepsEn />
      <CaseRailEn />
      <PricingTeaserEn />
      <FinalCTAEn />
    </div>
  );
}
