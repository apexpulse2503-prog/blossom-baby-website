import { tr } from '../localization/runtime';
import { homeAnchors, paths } from './paths';
export type NavigationItem = {
    label: string;
    to: string;
};
export const headerNavigation: NavigationItem[] = [
    { label: tr("content.home.70f8bb9a8a"), to: paths.home },
    { label: tr("content.leia.e71b60237e"), to: paths.leia },
    { label: tr("content.healthcare.bb6cad8763"), to: paths.healthcare },
    { label: tr("content.community.bfd58ee3a2"), to: paths.community },
    { label: tr("content.knowledge.dec1fccaba"), to: paths.knowledge },
    { label: tr("content.advertisers.76004515c2"), to: paths.advertisers },
    { label: tr("content.investors.266fbfab38"), to: paths.investors },
    { label: tr("content.contact.b37456c453"), to: paths.contact }
];
export const footerNavigation: { section: string; links: NavigationItem[] }[] = [
  {
    section: tr("navigation.sections.platform"),
    links: [
        { label: tr("content.pregnancy.e7511e02e6"), to: `${paths.knowledge}#pregnancy` },
        { label: tr("content.baby.development.6f96d15596"), to: `${paths.knowledge}#baby` },
        { label: tr("content.mom.wellbeing.8bd71dbded"), to: `${paths.knowledge}#mom` },
        { label: tr("content.family.growth.e610b2f078"), to: `${paths.knowledge}#family` },
        { label: tr("content.healthcare.bb6cad8763"), to: paths.healthcare },
        { label: tr("content.community.bfd58ee3a2"), to: paths.community }
    ],
  },
  {
    section: tr("navigation.sections.meetLeia"),
    links: [
        { label: tr("media.navigation.hub"), to: paths.leia },
        { label: tr("media.navigation.videos"), to: paths.leiaVideos },
        { label: tr("media.navigation.shorts"), to: paths.leiaShorts },
        { label: tr("media.navigation.podcast"), to: paths.leiaPodcast },
        { label: tr("media.navigation.articles"), to: paths.leiaArticles },
        { label: tr("media.navigation.ask"), to: paths.askLeia }
    ],
  },
  {
    section: tr("navigation.sections.business"),
    links: [
        { label: tr("content.for.advertisers.5d7b918280"), to: paths.advertisers },
        { label: tr("content.media.kit.1665cce0dc"), to: `${paths.advertisers}#media-kit` },
        { label: tr("content.for.investors.ef3c7b2ffe"), to: paths.investors },
        { label: tr("content.investor.deck.5b82adc1ae"), to: `${paths.investors}#investor-relations` },
        { label: tr("content.healthcare.partners.616e743f54"), to: paths.healthcare },
        { label: tr("navigation.apiEnterprise"), to: `${paths.contact}?topic=general` }
    ],
  },
  {
    section: tr("navigation.sections.company"),
    links: [
        { label: tr("content.our.story.c8927cf4e8"), to: homeAnchors.story },
        { label: tr("content.mission.vision.aa61e4d7ad"), to: homeAnchors.vision },
        { label: tr("content.blog.0b9d2b2362"), to: paths.blog },
        { label: tr("content.press.ea683ad616"), to: paths.press },
        { label: tr("content.careers.68d70e596c"), to: paths.careers },
        { label: tr("content.contact.b37456c453"), to: paths.contact }
    ],
  },
  {
    section: tr("navigation.sections.legal"),
    links: [
        { label: tr("content.privacy.policy.9db108ba6b"), to: paths.privacy },
        { label: tr("content.terms.of.service.0c8a9a95e2"), to: paths.terms },
        { label: tr("content.cookie.policy.e6e178ccc8"), to: paths.cookies },
        { label: tr("navigation.gdprCompliance"), to: paths.gdpr },
        { label: tr("content.healthcare.disclaimer.43478510fc"), to: paths.healthcareDisclaimer },
        { label: tr("content.advertising.policy.3520f47d3d"), to: paths.advertisingPolicy }
    ],
  },
];
