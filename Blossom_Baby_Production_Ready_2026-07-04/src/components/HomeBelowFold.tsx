import AdvertisersSection from './AdvertisersSection';
import AppShowcase from './AppShowcase';
import CommunitySection from './CommunitySection';
import EarlyAccess from './EarlyAccess';
import EcosystemSection from './EcosystemSection';
import FAQSection from './FAQSection';
import FamilyJourney, { JourneySeparator } from './FamilyJourney';
import FinalCTA from './FinalCTA';
import GlobalGrowth from './GlobalGrowth';
import HealthcareNetwork from './HealthcareNetwork';
import LeiaStory from './LeiaStory';
import MarketSection from './MarketSection';
import MeetLeiaAI from './MeetLeiaAI';
import PartnersSection from './PartnersSection';
import ProblemSection from './ProblemSection';
import VisionSection from './VisionSection';
import WhoIsLeia from './WhoIsLeia';

export default function HomeBelowFold() {
  return (
    <>
      <WhoIsLeia />
      <VisionSection />
      <ProblemSection />
      <FamilyJourney />
      <EcosystemSection />
      <AppShowcase />
      <JourneySeparator />
      <MeetLeiaAI />
      <LeiaStory />
      <GlobalGrowth />
      <JourneySeparator />
      <HealthcareNetwork />
      <CommunitySection />
      <JourneySeparator />
      <AdvertisersSection />
      <MarketSection />
      <EarlyAccess />
      <PartnersSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
