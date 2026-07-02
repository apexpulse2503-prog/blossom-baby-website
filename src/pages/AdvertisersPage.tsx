import { tr } from '../localization/runtime';
import { BarChart3, HeartHandshake, Megaphone, ShieldCheck, Target, TrendingUp, Users } from 'lucide-react';
import PageCTA from '../components/page/PageCTA';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import ResponsiveImage from '../components/ResponsiveImage';
import { mediaRegistry } from '../content/mediaRegistry';
export default function AdvertisersPage() {
    return (<>
      <PageHero eyebrow={tr("content.for.advertisers.5d7b918280")} title={tr("content.reach.the.4800d1fe77")} highlight={tr("content.family.audience.72223674b0")} description={tr("content.a.dedicated.architecture.for.brand.partner.708df551a5")} icon={Target} primaryAction={{ label: tr("content.contact.advertising.team.493385d914"), to: "/contact?topic=advertising" }} secondaryAction={{ label: tr("content.see.the.ecosystem.2d79458a79"), to: "/#ecosystem" }}/>
      <section className="px-4 pb-16 sm:pb-20 bg-bg"><div className="max-w-5xl mx-auto rounded-4xl overflow-hidden shadow-card relative h-64 sm:h-80"><ResponsiveImage src={mediaRegistry.advertisers.image!} alt={tr("content.family.audience.72223674b0")} width="1122" height="1683" loading="eager" decoding="async" className="w-full h-full object-cover object-[center_28%]"/><div className="absolute inset-0 bg-gradient-to-r from-text-primary/45 via-transparent to-transparent"/></div></section>
      <PageSection id="commercial-overview" eyebrow={tr("content.partner.with.us.8f31ef6984")} title={tr("phase19.advertising.title")} description={tr("phase19.advertising.description")} items={[
            { title: tr("phaseX.business.who"), description: tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a"), icon: HeartHandshake },
            { title: tr("phaseX.business.forWhom"), description: tr("content.expectant.mothers.new.fathers.pediatric.he.769c426fc0"), icon: Users },
            { title: tr("phaseX.business.value"), description: tr("content.clear.campaign.content.and.strategic.partn.abc9fefde7"), icon: Target },
            { title: tr("phaseX.business.whyNow"), description: tr("phase19.partnerLevels.foundingDescription"), icon: TrendingUp },
            { title: tr("phaseX.business.next"), description: tr("phase19.early.advertiserNext"), icon: ShieldCheck },
            { title: tr("phaseX.business.apply"), description: tr("phase19.early.advertiserDescription"), icon: Megaphone, to: "/#early-access", actionLabel: tr("phase19.early.advertiserCta") }
        ]}/>
      <PageSection id="audience" eyebrow={tr("content.audience.51d9934555")} title={tr("content.family.audience.72223674b0")} description={tr("content.structured.audience.pathways.across.pregna.6455268aad")} items={[
            { title: tr("content.stage.based.context.2dd27ff55b"), description: tr("content.reach.families.through.relevant.life.stage.970a20e32b"), icon: Users },
            { title: tr("content.trusted.environment.2bcace11ba"), description: tr("content.brand.participation.designed.for.a.family..56555125b9"), icon: Target },
            { title: tr("content.partnership.paths.ad024a8d1a"), description: tr("content.clear.campaign.content.and.strategic.partn.abc9fefde7"), icon: Megaphone }
        ]}/>
      <PageSection id="advertising-formats" eyebrow={tr("content.advertising.formats.8434f1faa6")} title={tr("content.advertising.formats.8434f1faa6")} items={[
            { title: tr("content.contextual.campaigns.1cde87a4ea"), description: tr("content.architecture.for.stage.relevant.campaign.p.ac0b0727ab"), icon: Target },
            { title: tr("content.brand.content.62597bea70"), description: tr("content.structured.opportunities.for.useful.family.d7b127b453"), icon: Megaphone },
            { title: tr("content.partnership.programs.e4dffe7531"), description: tr("content.scalable.entry.points.for.larger.brand.col.927e03718c"), icon: Users }
        ]} tone="soft"/>
      <PageSection id="brand-safety" eyebrow={tr("content.trusted.environment.2bcace11ba")} title={tr("content.trusted.environment.2bcace11ba")} description={tr("legal.advertising-policy.sections.principles.body")} items={[
            { title: tr("content.stage.based.context.2dd27ff55b"), description: tr("content.reach.families.through.relevant.life.stage.970a20e32b"), icon: HeartHandshake },
            { title: tr("content.brand.content.62597bea70"), description: tr("content.structured.opportunities.for.useful.family.d7b127b453"), icon: ShieldCheck },
            { title: tr("content.campaign.reporting.41842e2d29"), description: tr("content.a.dedicated.area.for.verified.audience.eng.a9b90a44dd"), icon: BarChart3 }
        ]}/>
      <PageSection id="media-kit-experience" eyebrow={tr("phase11.cta.requestMediaKit")} title={tr("content.global.family.infrastructure.660b8c4a58")} description={tr("phase19.copy.advertisers")} items={[
            { title: tr("phaseX.business.who"), description: tr("phase11.hero.description"), icon: HeartHandshake },
            { title: tr("content.audience.51d9934555"), description: tr("content.structured.audience.pathways.across.pregna.6455268aad"), icon: Users },
            { title: tr("content.vision.40b0906c4f"), description: tr("content.blossom.baby.s.investor.narrative.remains..ed2b586873"), icon: TrendingUp },
            { title: tr("content.advertising.opportunities.69e9cd3519"), description: tr("content.we.offer.contextual.native.placements.in.t.2b8eca0a79"), icon: Megaphone },
            { title: tr("content.trusted.environment.2bcace11ba"), description: tr("legal.advertising-policy.sections.principles.body"), icon: ShieldCheck },
            { title: tr("content.global.expansion.d60cbb2274"), description: tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e"), icon: TrendingUp },
            { title: tr("phaseX.business.next"), description: tr("phase20.advertiser.prelaunchReview"), icon: BarChart3 }
        ]} tone="soft"/>
      <PageSection id="placement-guide" eyebrow={tr("phase19.form.placement")} title={tr("phase19.advertising.title")} description={tr("phase19.partnerLevels.description")} items={[...['hero','healthcare','family','community','knowledge','education','footer','mobile'].map((id) => ({ title: tr(`phase19.placement.${id}.name`), description: `${tr(`phase19.placement.${id}.where`)} ${tr(`phase19.placement.${id}.format`)}`, icon: Target, to: `/contact?topic=advertising&placement=${id}`, actionLabel: tr("phase19.advertising.apply") })), { title: tr("phase11.advertisers.inventory.newsletter.title"), description: tr("phase11.advertisers.inventory.newsletter.description"), icon: Megaphone, to: "/contact?topic=advertising&placement=newsletter", actionLabel: tr("phase19.advertising.apply") }, { title: tr("content.the.app.e37142db23"), description: tr("content.structured.opportunities.for.useful.family.d7b127b453"), icon: Target, to: "/contact?topic=advertising&placement=app-showcase", actionLabel: tr("phase19.advertising.apply") }]}/>
      <PageSection id="sponsorship-opportunities" eyebrow={tr("phase19.partnerLevels.title")} title={tr("content.partnership.programs.e4dffe7531")} description={tr("phase19.partnerLevels.description")} items={[
            { title: tr("phase19.partnerLevels.founding"), description: tr("phase19.partnerLevels.foundingDescription"), icon: HeartHandshake, to: "/#early-access", actionLabel: tr("phaseX.cta.becomeFoundingPartner") },
            { title: tr("phase19.partnerLevels.growth"), description: tr("phase19.partnerLevels.growthDescription"), icon: TrendingUp, to: "/contact?topic=advertising", actionLabel: tr("phase11.cta.partnershipInquiry") },
            { title: tr("phase19.partnerLevels.premium"), description: tr("phase19.partnerLevels.premiumDescription"), icon: Target, to: "/contact?topic=advertising", actionLabel: tr("phase19.advertising.apply") }
        ]} tone="soft"/>
      <PageSection id="reach-statistics" eyebrow={tr("content.reach.statistics.e5d146bc45")} title={tr("content.reach.measurement.40f79eec51")} description={tr("content.a.dedicated.area.for.verified.audience.eng.a9b90a44dd")} items={[
            { title: tr("content.audience.reach.76256eddf8"), description: tr("content.future.connection.point.for.verified.reach.3c52638467"), icon: TrendingUp },
            { title: tr("content.campaign.reporting.41842e2d29"), description: tr("content.future.connection.point.for.performance.da.9cd56c51e6"), icon: BarChart3 }
        ]}/>
      <PageCTA id="media-kit" title={tr("content.request.the.media.kit.d1b80952c3")} description={tr("content.use.the.advertising.contact.path.to.reques.367f69d348")} label={tr("content.contact.advertising.team.493385d914")} to="/contact?topic=advertising"/>
    </>);
}
