import { useParams, Navigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import NicheHero from '../components/niche/NicheHero';
import NichePainPoints from '../components/niche/NichePainPoints';
import NicheSolution from '../components/niche/NicheSolution';
import NicheScenario from '../components/niche/NicheScenario';
import NicheFeatures from '../components/niche/NicheFeatures';
import NicheCtaFooter from '../components/niche/NicheCtaFooter';
import { getNicheBySlug } from '../data/niches';
import { coreFeatures } from '../data/features';

export default function NichePage() {
  const { slug } = useParams();
  const niche = getNicheBySlug(slug);

  if (!niche) {
    return <Navigate to="/solutions" replace />;
  }

  const highlightedFeatures = (niche.highlightedFeatures ?? [])
    .map((id) => coreFeatures.find((f) => f.id === id))
    .filter(Boolean);

  return (
    <PageWrapper title={niche.metaTitle} description={niche.metaDescription}>
      <NicheHero niche={niche} />
      <NichePainPoints painPoints={niche.painPoints} label={niche.label} />
      <NicheSolution solutions={niche.solutions} />
      <NicheScenario scenario={niche.scenario} />
      <NicheFeatures features={highlightedFeatures} nicheName={niche.label} />
      <NicheCtaFooter cta={niche.cta} />
    </PageWrapper>
  );
}
