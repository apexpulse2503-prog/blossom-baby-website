import { mediaRegistry } from './mediaRegistry';
import { createSeoContentSlot, registerPageSections } from './pageRegistry';
import type { ContentBlock } from './types';

const block = (
  id: string,
  titleKey: string,
  descriptionKey: string,
  media: keyof typeof mediaRegistry = 'default',
  cta: ContentBlock['cta'] = [],
  stats: ContentBlock['stats'] = [],
): ContentBlock => ({
  id,
  titleKey,
  subtitleKey: descriptionKey,
  descriptionKey,
  cta,
  stats,
  media: mediaRegistry[media],
  seo: createSeoContentSlot('home'),
});

export const homeContentRegistry = {
  hero: block('Hero', 'content.your.family.s.f94cf69c8e', 'content.one.ecosystem.supporting.67582d7315', 'hero', [
    { labelKey: 'content.join.early.access.0fb47072cb', to: '#early-access' },
    { labelKey: 'content.meet.leia.2524bae0b0', to: '/leia' },
  ], [
    { value: '26', labelKey: 'phase3.metrics.languages' },
    { value: '8', labelKey: 'phase3.metrics.coreJourneys' },
  ]),
  whoIsLeia: block('WhoIsLeia', 'content.meet.leia.2524bae0b0', 'content.leia.learns.your.family.s.unique.needs.and.14415726b3', 'whoIsLeia'),
  vision: block('Vision', 'content.global.vision.16aa31e228', 'content.one.ecosystem.supporting.67582d7315'),
  problem: block('Problem', 'content.fragmented.healthcare.b44f375586', 'content.appointments.are.hard.to.get.doctors.have..17509453a3'),
  oneEcosystem: block('OneEcosystem', 'content.one.ecosystem.ef2fc5b82f', 'content.one.ecosystem.supporting.67582d7315'),
  appShowcase: block('AppShowcase', 'content.one.ecosystem.ef2fc5b82f', 'content.one.ecosystem.supporting.67582d7315', 'appShowcase'),
  meetLeiaAI: block('MeetLeiaAI', 'content.meet.leia.2524bae0b0', 'content.leia.learns.your.family.s.unique.needs.and.14415726b3', 'meetLeia'),
  leiaStory: block('LeiaStory', 'content.meet.your.guide.3835625bcf', 'content.leia.learns.your.family.s.unique.needs.and.14415726b3', 'whoIsLeia'),
  globalGrowth: block('GlobalGrowth', 'content.global.expansion.d60cbb2274', 'content.global.scale.ed8a72ade1'),
  healthcare: block('Healthcare', 'content.healthcare.network.4447ac4a5a', 'content.leia.bridges.the.gap.between.families.and..548c09616b', 'healthcare', [
    { labelKey: 'content.apply.for.partnership.ea763f39d8', to: '/contact?topic=healthcare' },
  ]),
  community: block('Community', 'content.community.bfd58ee3a2', 'content.millions.of.parents.sharing.the.same.journ.52af017139', 'community', [
    { labelKey: 'content.join.the.community.b76b4b572b', to: '#early-access' },
  ]),
  advertisers: block('Advertisers', 'content.for.advertisers.5d7b918280', 'content.reach.premium.family.audiences.at.life.s.m.e094dbaf4c', 'advertisers'),
  futureMarket: block('FutureMarket', 'content.global.family.market.9e7cb08658', 'content.global.operating.system.for.modern.familie.0c7a5dd9e9', 'investors'),
  earlyAccess: block('EarlyAccess', 'content.early.access.7e66ad9348', 'content.get.early.access.to.the.full.blossom.baby..c3172cc875', 'hero'),
  partners: block('Partners', 'content.partnership.paths.ad024a8d1a', 'content.partnership.programs.e4dffe7531', 'advertisers'),
  faq: block('FAQ', 'content.common.7de90a6524', 'content.everything.you.need.to.know.about.blossom..92321664c9'),
  footer: block('Footer', 'seo.routes.home.title', 'seo.routes.home.description'),
} as const satisfies Record<string, ContentBlock>;

registerPageSections('home', Object.values(homeContentRegistry));
