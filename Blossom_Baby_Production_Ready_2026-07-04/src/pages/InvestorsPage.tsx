import { tr } from '../localization/runtime';
import { BarChart3, Blocks, Building2, Database, Globe, HeartHandshake, Languages, Lightbulb, MapPin, Megaphone, Network, Stethoscope, TrendingUp, UserPlus, Users } from 'lucide-react';
import PageCTA from '../components/page/PageCTA';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import AbstractVisual from '../components/AbstractVisual';
const crmSections = [
  ["phaseX.crm.overview", Database], ["phaseX.crm.registrations", UserPlus], ["phaseX.crm.advertisers", Megaphone], ["phaseX.crm.investors", TrendingUp], ["phaseX.crm.healthcare", Stethoscope], ["phaseX.crm.partners", HeartHandshake], ["phaseX.crm.countries", MapPin], ["phaseX.crm.languages", Languages], ["phaseX.crm.utm", BarChart3], ["phaseX.crm.funnel", Network], ["phaseX.crm.placements", Blocks], ["phaseX.crm.conversions", TrendingUp], ["content.contextual.campaigns.1cde87a4ea", Megaphone], ["content.performance.analytics.a19534e43c", BarChart3], ["newsletter.heading", UserPlus], ["content.partner.standards.8cd79dc1fd", Database],
] as const;
const crmLeadCards = [
  ["phaseX.crm.family", Users], ["phaseX.crm.advertiser", Megaphone], ["phaseX.crm.investor", TrendingUp], ["phaseX.crm.clinic", Building2], ["phaseX.crm.partner", HeartHandshake],
] as const;
export default function InvestorsPage() {
    return (<>
      <PageHero eyebrow={tr("content.for.investors.ef3c7b2ffe")} title={tr("content.the.future.of.c856c69929")} highlight={tr("content.family.intelligence.4f23acf533")} description={tr("content.a.dedicated.investor.architecture.for.visi.df5523b02c")} icon={TrendingUp} primaryAction={{ label: tr("content.contact.investor.relations.b9587e0f0d"), to: "/contact?topic=investors" }} secondaryAction={{ label: tr("content.see.the.ecosystem.2d79458a79"), to: "/#ecosystem" }}/>
      <section className="px-4 pb-16 sm:pb-20 bg-bg"><div className="max-w-5xl mx-auto rounded-4xl overflow-hidden shadow-card"><AbstractVisual variant="ecosystem-map" title={tr("content.global.family.infrastructure.660b8c4a58")} className="h-64 sm:h-80" /></div></section>
      <PageSection id="vision" eyebrow={tr("content.vision.40b0906c4f")} title={tr("content.global.family.infrastructure.660b8c4a58")} description={tr("content.blossom.baby.s.investor.narrative.remains..ed2b586873")} items={[
            { title: tr("content.family.platform.e66b32bf6b"), description: tr("content.one.scalable.architecture.supporting.the.c.c3312558ad"), icon: Lightbulb },
            { title: tr("content.global.reach.45e21bb253"), description: tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e"), icon: Globe }
        ]}/>
      <PageSection id="investment-story" eyebrow={tr("phaseX.cta.learnVision")} title={tr("content.the.future.of.c856c69929")} description={tr("content.blossom.baby.s.investor.narrative.remains..ed2b586873")} items={[
            { title: tr("content.fragmented.healthcare.b44f375586"), description: tr("phase11.investors.description"), icon: Lightbulb },
            { title: tr("content.market.size.ff86bda3a5"), description: tr("content.a.structured.destination.for.validated.mar.2a2e88ac8f"), icon: BarChart3 },
            { title: tr("content.family.technology.009ba4238e"), description: tr("content.one.scalable.architecture.supporting.the.c.c3312558ad"), icon: Blocks },
            { title: tr("content.leia.e71b60237e"), description: tr("phase11.leia.story.description"), icon: Lightbulb },
            { title: tr("content.healthcare.provider.network.9febf666e1"), description: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"), icon: Network },
            { title: tr("content.diversified.revenue.model.0b8ff1efd6"), description: tr("content.blossom.baby.s.multi.layered.business.mode.7a58274cab"), icon: TrendingUp },
            { title: tr("content.global.expansion.d60cbb2274"), description: tr("phase3.roadmap.responsibleScale"), icon: Globe },
            { title: tr("content.the.vision.8574373e98"), description: tr("content.global.family.infrastructure.660b8c4a58"), icon: HeartHandshake }
        ]} tone="soft"/>
      <PageSection id="market-size" eyebrow={tr("content.market.size.ff86bda3a5")} title={tr("content.market.size.ff86bda3a5")} description={tr("content.a.structured.destination.for.validated.mar.2a2e88ac8f")} items={[
            { title: tr("content.family.technology.009ba4238e"), description: tr("content.market.context.for.digital.family.products.f9160fec0a"), icon: BarChart3 },
            { title: tr("content.healthcare.technology.e2e32b3ae1"), description: tr("content.market.context.for.connected.maternity.and.de580b101b"), icon: TrendingUp },
            { title: tr("content.family.economy.bc3daf6d84"), description: tr("content.market.context.for.trusted.brands.and.part.277ae7532e"), icon: Globe }
        ]} tone="soft"/>
      <PageSection id="business-model" eyebrow={tr("content.diversified.revenue.model.0b8ff1efd6")} title={tr("content.diversified.revenue.model.0b8ff1efd6")} description={tr("content.blossom.baby.s.multi.layered.business.mode.7a58274cab")} items={[
            { title: tr("content.premium.family.subscriptions.8a952bfac6"), description: tr("content.future.connection.point.for.verified.produ.cfac9394bb"), icon: Lightbulb },
            { title: tr("content.advertising.brand.partnerships.31b04fbdd1"), description: tr("content.a.dedicated.architecture.for.brand.partner.708df551a5"), icon: HeartHandshake },
            { title: tr("content.healthcare.provider.network.9febf666e1"), description: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"), icon: Network },
            { title: tr("content.enterprise.api.white.label.4123816186"), description: tr("content.one.scalable.architecture.supporting.the.c.c3312558ad"), icon: Blocks }
        ]}/>
      <PageSection id="capital-priorities" eyebrow={tr("phase11.investors.stage.title")} title={tr("phase11.investors.next.title")} description={tr("phase11.investors.next.description")} items={[
            { title: tr("content.family.technology.009ba4238e"), description: tr("content.one.scalable.architecture.supporting.the.c.c3312558ad"), icon: Blocks },
            { title: tr("phase3.principles.safety"), description: tr("phase11.trust.description"), icon: HeartHandshake },
            { title: tr("phase3.roadmap.languageFoundation"), description: tr("content.localized.for.every.culture.language.and.h.e0c705bcbf"), icon: Languages },
            { title: tr("phase3.roadmap.partnerReadiness"), description: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"), icon: Network }
        ]} tone="soft"/>
      <PageSection id="illustrative-roadmap" eyebrow={tr("phase3.status.roadmap")} title={tr("content.development.roadmap.0b8628f363")} description={tr("content.blossom.baby.s.investor.narrative.remains..ed2b586873")} items={[
            { title: tr("phase3.roadmap.languageFoundation"), description: tr("content.fluent.in.6.languages.with.cultural.contex.72bc50a602"), icon: Globe },
            { title: tr("phase3.roadmap.partnerReadiness"), description: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"), icon: Network },
            { title: tr("phase3.roadmap.regionalLearning"), description: tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e"), icon: TrendingUp }
        ]} tone="soft"/>
      <PageSection id="growth-metrics" eyebrow={tr("content.growth.metrics.42accc00b2")} title={tr("content.growth.metrics.42accc00b2")} description={tr("content.a.production.ready.location.for.verified.t.a3f565f790")} items={[
            { title: tr("content.product.growth.4b2ca88195"), description: tr("content.future.connection.point.for.verified.produ.cfac9394bb"), icon: TrendingUp },
            { title: tr("content.network.growth.c20d4e0804"), description: tr("content.future.connection.point.for.verified.ecosy.955ee30296"), icon: Globe }
        ]}/>
      <section id="crm-preview" className="section-padding bg-bg"><div className="max-w-7xl mx-auto"><div className="text-center max-w-3xl mx-auto mb-10"><div className="section-tag mx-auto mb-5">{tr("phaseX.crm.overview")}</div><h2 className="font-serif text-4xl sm:text-5xl font-bold text-text-primary mb-4">{tr("phaseX.crm.title")}</h2><p className="text-text-secondary text-lg">{tr("phaseX.crm.description")}</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">{crmSections.map(([key, Icon], index) => (<div key={key} className="card-base p-5"><Icon size={20} className="text-primary mb-3"/><h3 className="font-semibold text-text-primary">{tr(key)}</h3><p className="text-text-muted text-xs mt-2">{tr(index < 6 ? "phaseX.crm.waiting" : "phaseX.crm.afterLaunch")}</p></div>))}</div><div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">{crmLeadCards.map(([key, Icon]) => (<div key={key} className="card-base p-5"><Icon size={20} className="text-leia mb-3"/><h3 className="font-semibold text-text-primary">{tr(key)}</h3><p className="text-text-muted text-xs mt-2">{tr("phaseX.crm.noData")}</p></div>))}</div><div className="flex flex-wrap justify-center gap-2">{["new","contacted","qualified","negotiation","approved","rejected"].map((status) => (<span key={status} className="section-tag">{tr(`phaseX.crm.${status}`)}</span>))}</div></div></section>
      <section className="px-4 py-16 bg-white"><div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5"><AbstractVisual variant="ecosystem-map" title={tr("phaseX.media.global")} className="h-64 rounded-4xl"/><AbstractVisual variant="audience" title={tr("phaseX.media.partner")} className="h-64 rounded-4xl"/><AbstractVisual variant="leia-signal" title={tr("phaseX.media.leia")} className="h-64 rounded-4xl"/></div><p className="text-center text-text-muted text-xs mt-5">{tr("content.blossom.baby.s.investor.narrative.remains..ed2b586873")}</p></section>
      <PageCTA id="investor-relations" title={tr("content.investor.relations.3a49ad474d")} description={tr("content.qualified.investors.can.use.the.dedicated..607c95dcf8")} label={tr("content.contact.investor.relations.b9587e0f0d")} to="/contact?topic=investors"/>
    </>);
}
