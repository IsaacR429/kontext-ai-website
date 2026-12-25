import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Container from "../../components/ui/Container.jsx";

import HeroSection from "./sections/HeroSection.jsx";
import InstitutionalTrustSection from "./sections/InstitutionalTrustSection.jsx";
import RegionalPriorities from "./sections/RegionalPriorities.jsx";
import ExpertiseSection from "./sections/ExpertiseSection.jsx";
import SectorsSection from "./sections/SectorsSection.jsx";
import GovKnowledgeSection from "./sections/GovKnowledgeSection.jsx";
import KontextAISection from "./sections/KontextAISection.jsx";
import TransformationSection from "./sections/TransformationSection.jsx";
import CommitmentSection from "./sections/CommitmentSection.jsx";
import EngagementSection from "./sections/EngagementSection.jsx";

import InitiativeIntro from "../../components/sections/InitiativeIntro.jsx";
import { getInitiative } from "../../data/initiatives.js";

const initiative = getInitiative("kontextai");

export default function HomePage() {
  const { language } = useParams();
  const { t } = useTranslation("products", { lng: language });
  return (
    <>
      <HeroSection />
      <InstitutionalTrustSection />
      <RegionalPriorities />
      <ExpertiseSection />
      <SectorsSection />

      <div className="kai-home-products bg-white pb-8 lg:pb-10">
        <InitiativeIntro initiative={initiative} />

        <Container>
          <div className="kai-product-grid grid items-stretch gap-4 pt-3 lg:grid-cols-2">
            <GovKnowledgeSection />
            <KontextAISection />
          </div>

          <p className="mx-auto mt-5 max-w-[900px] text-center text-sm leading-6 text-[var(--bmc-muted)]">
            {t(`${initiative.translationKey}.independence`)}
          </p>
        </Container>
      </div>
      <TransformationSection />
      <CommitmentSection />

      <EngagementSection />
    </>
  );
}
