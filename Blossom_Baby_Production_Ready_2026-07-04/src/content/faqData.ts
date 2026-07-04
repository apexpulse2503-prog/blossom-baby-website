import { tr } from '../localization/runtime';

export type FAQ = {
  q: string;
  a: string;
};

export type FAQRecord = {
  id: string;
  questionKey: string;
  answerKey: string;
};

export type FAQCategoryRecord = {
  id: string;
  labelKey: string;
  faqs: FAQRecord[];
};

export const faqCollection: FAQCategoryRecord[] = [
  {
    id: 'families',
    labelKey: 'content.for.families.06e921684a',
    faqs: [
      { id: 'what-is-blossom-baby', questionKey: 'content.what.is.blossom.baby.and.who.is.it.for.a835d244aa', answerKey: 'content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a' },
      { id: 'what-is-leia', questionKey: 'content.what.is.leia.and.how.does.she.help.my.fami.1b3d08835e', answerKey: 'content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a' },
      { id: 'access', questionKey: 'content.is.blossom.baby.free.to.use.ed47b56683', answerKey: 'content.early.access.is.completely.free.for.foundi.5ec450ea9b' },
      { id: 'privacy', questionKey: 'content.is.my.health.data.private.and.secure.68248dfda5', answerKey: 'legal.privacy.description' },
      { id: 'availability', questionKey: 'content.which.countries.is.blossom.baby.available..75e1fa04e4', answerKey: 'phase3.roadmap.responsibleScale' },
    ],
  },
  {
    id: 'advertisers',
    labelKey: 'content.for.advertisers.5d7b918280',
    faqs: [
      { id: 'formats', questionKey: 'content.what.advertising.formats.does.blossom.baby.fccbee3c2d', answerKey: 'content.a.dedicated.architecture.for.brand.partner.708df551a5' },
      { id: 'budget', questionKey: 'content.what.is.the.minimum.advertising.budget.6b5a543835', answerKey: 'content.use.the.advertising.contact.path.to.reques.367f69d348' },
      { id: 'targeting', questionKey: 'content.how.is.audience.targeting.managed.da1b49d209', answerKey: 'legal.advertising-policy.sections.principles.body' },
      { id: 'metrics', questionKey: 'content.what.performance.metrics.do.advertisers.re.d729e9c613', answerKey: 'content.a.dedicated.area.for.verified.audience.eng.a9b90a44dd' },
    ],
  },
  {
    id: 'pregnancy',
    labelKey: 'content.pregnancy.e7511e02e6',
    faqs: [
      { id: 'pregnancy-journey', questionKey: 'content.pregnancy.e7511e02e6', answerKey: 'content.future.ready.article.and.guide.categories..eb139d5f52' },
      { id: 'pregnancy-tracking', questionKey: 'content.smart.alerts.50506514da', answerKey: 'content.week.by.week.tracking.symptom.management.b.410a6f3f87' },
      { id: 'pregnancy-safety', questionKey: 'content.is.blossom.baby.s.medical.guidance.clinica.b2c1981a47', answerKey: 'legal.healthcare-disclaimer.sections.noReplacement.body' },
    ],
  },
  {
    id: 'baby',
    labelKey: 'content.baby.13c3d98d3a',
    faqs: [
      { id: 'baby-development', questionKey: 'content.baby.development.57b4efeaa0', answerKey: 'content.a.content.destination.for.development.feed.8455997bc8' },
      { id: 'baby-tracker', questionKey: 'content.baby.tracker.f619b4eca0', answerKey: 'content.development.milestones.feeding.logs.sleep..f48d50550b' },
      { id: 'baby-patterns', questionKey: 'content.growth.analytics.5ab5b6bb49', answerKey: 'content.beautiful.charts.showing.your.baby.s.progr.56023a7c78' },
    ],
  },
  {
    id: 'mom',
    labelKey: 'content.mom.0967082f2a',
    faqs: [
      { id: 'mom-recovery', questionKey: 'content.mother.wellbeing.78a762d4d2', answerKey: 'content.a.content.destination.for.recovery.mental..e3deb4756e' },
      { id: 'mom-wellbeing', questionKey: 'content.wellness.score.4edf927bfa', answerKey: 'content.daily.family.wellbeing.score.based.on.mult.5b9fcbccb1' },
      { id: 'mom-support', questionKey: 'content.community.bfd58ee3a2', answerKey: 'phase11.community.description' },
    ],
  },
  {
    id: 'leia',
    labelKey: 'content.leia.e71b60237e',
    faqs: [
      { id: 'leia-role', questionKey: 'content.what.is.leia.and.how.does.she.help.my.fami.1b3d08835e', answerKey: 'content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a' },
      { id: 'leia-learning', questionKey: 'media.about.valueLearning', answerKey: 'media.about.valueLearningDescription' },
      { id: 'leia-boundaries', questionKey: 'content.is.blossom.baby.s.medical.guidance.clinica.b2c1981a47', answerKey: 'phase11.healthcare.boundary' },
      { id: 'leia-future', questionKey: 'media.about.future', answerKey: 'media.about.futureDescription' },
    ],
  },
  {
    id: 'community',
    labelKey: 'content.community.bfd58ee3a2',
    faqs: [
      { id: 'community-purpose', questionKey: 'content.community.network.0baeeaba00', answerKey: 'phase11.community.description' },
      { id: 'community-groups', questionKey: 'content.parent.groups.fb78bbef82', answerKey: 'content.communities.organized.around.stage.locatio.cd8a9861d9' },
      { id: 'community-safety', questionKey: 'phase3.principles.safety', answerKey: 'phase11.trust.description' },
    ],
  },
  {
    id: 'healthcare',
    labelKey: 'content.for.healthcare.72b3a6f118',
    faqs: [
      { id: 'join', questionKey: 'content.how.do.i.join.the.blossom.baby.healthcare..443496d715', answerKey: 'content.connect.with.the.blossom.baby.team.about.c.16b776f5c6' },
      { id: 'scope', questionKey: 'content.what.does.the.healthcare.partnership.inclu.61357cc926', answerKey: 'content.a.scalable.program.area.for.credentialing..0115b64c2c' },
      { id: 'clinical', questionKey: 'content.is.blossom.baby.s.medical.guidance.clinica.b2c1981a47', answerKey: 'legal.healthcare-disclaimer.sections.noReplacement.body' },
    ],
  },
  {
    id: 'investors',
    labelKey: 'content.for.investors.ef3c7b2ffe',
    faqs: [
      { id: 'funding', questionKey: 'content.is.blossom.baby.currently.raising.investme.6bd1fd4b17', answerKey: 'content.qualified.investors.can.use.the.dedicated..607c95dcf8' },
      { id: 'stage', questionKey: 'content.what.stage.is.blossom.baby.at.30ce20fbdd', answerKey: 'content.a.structured.destination.for.validated.mar.2a2e88ac8f' },
      { id: 'deck', questionKey: 'content.how.can.i.request.an.investor.deck.702e018744', answerKey: 'content.qualified.investors.can.use.the.dedicated..607c95dcf8' },
    ],
  },
];

export const faqCategories: { label: string; faqs: FAQ[] }[] = faqCollection.map(
  ({ labelKey, faqs }) => ({
    label: tr(labelKey),
    faqs: faqs.map(({ questionKey, answerKey }) => ({
      q: tr(questionKey),
      a: tr(answerKey),
    })),
  }),
);

export function getAllFaqs() {
  return faqCategories.flatMap(({ faqs }) => faqs);
}
