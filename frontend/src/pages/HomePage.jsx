import PageWrapper from '../components/layout/PageWrapper';
import HeroSection from '../components/sections/HeroSection';

import StatsBanner from '../components/sections/StatsBanner';
import FeaturesGrid from '../components/sections/FeaturesGrid';
import HowItWorks from '../components/sections/HowItWorks';
import SystemFlowDiagram from '../components/sections/SystemFlowDiagram';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import PricingSection from '../components/sections/PricingSection';
import CtaBanner from '../components/sections/CtaBanner';

export default function HomePage() {
  return (
    <PageWrapper
      title="Home"
      description="AutoFlow CRM installs a fully automated revenue system for service businesses in 24 hours. Automate lead intake, AI qualification, booking, contracts, payments, and reviews — all in one platform."
    >
      <HeroSection />
      <StatsBanner />
      <FeaturesGrid />
      <HowItWorks />
      <SystemFlowDiagram />
      <TestimonialsSection />
      <PricingSection />
      <CtaBanner />
    </PageWrapper>
  );
}
