import { tr } from '../localization/runtime';
import { Building2, HeartPulse, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import PageCTA from '../components/page/PageCTA';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import FollowLeiaBar from '../components/leia/FollowLeiaBar';
import AbstractVisual from '../components/AbstractVisual';
import ResponsiveImage from '../components/ResponsiveImage';
import { mediaRegistry } from '../content/mediaRegistry';
export default function HealthcarePage() {
    return (<>
      <PageHero eyebrow={tr("content.healthcare.network.4447ac4a5a")} title={tr("content.trusted.care.for.b65bfac8b3")} highlight={tr("content.every.family.077e2167e8")} description={tr("content.a.dedicated.architecture.for.clinics.provi.362e6aa604")} icon={Stethoscope} primaryAction={{ label: tr("content.contact.healthcare.team.5cb19b93a7"), to: "/contact?topic=healthcare" }} secondaryAction={{ label: tr("content.explore.the.full.platform.fed0d47ed2"), to: "/knowledge" }}/>
      <FollowLeiaBar />
      <PageSection id="healthcare-commercial-overview" eyebrow={tr("phase11.cta.partnershipPathway")} title={tr("phase20.partnerships.title")} description={tr("phase19.copy.healthcare")} items={[
            { title: tr("phaseX.business.who"), description: tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a"), icon: HeartPulse },
            { title: tr("phaseX.business.forWhom"), description: tr("content.architecture.for.clinics.hospitals.materni.e9e8c24306"), icon: Building2 },
            { title: tr("phaseX.business.value"), description: tr("phase11.healthcare.profile.description"), icon: ShieldCheck },
            { title: tr("phaseX.business.whyNow"), description: tr("phase11.healthcare.onboarding.description"), icon: Users },
            { title: tr("phaseX.business.next"), description: tr("content.network.setup.and.service.configuration.pa.1d2780b9d6"), icon: Stethoscope },
            { title: tr("phaseX.business.apply"), description: tr("content.connect.with.the.blossom.baby.team.about.c.16b776f5c6"), icon: Building2, to: "/contact?topic=healthcare", actionLabel: tr("phase11.cta.contactHealthcareTeam") }
        ]}/>
      <section className="px-4 pb-16 sm:pb-20 bg-white"><div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5"><div className="relative h-64 rounded-4xl overflow-hidden shadow-card"><ResponsiveImage src={mediaRegistry.healthcare.image!} alt={tr("content.leia.bridging.families.and.trusted.healthc.7de341bbb5")} width="1122" height="1402" loading="lazy" decoding="async" className="w-full h-full object-cover object-top"/></div><AbstractVisual variant="healthcare" title={tr("phase11.healthcare.onboarding.title")} className="h-64 rounded-4xl"/><AbstractVisual variant="family-garden" title={tr("phase11.healthcare.profile.title")} className="h-64 rounded-4xl"/></div><p className="text-center text-text-muted text-xs mt-5">{tr("phase11.healthcare.boundary")}</p></section>
      <PageSection id="benefits" eyebrow={tr("content.benefits.927f406737")} title={tr("content.connected.healthcare.benefits.de5d0ce5f4")} description={tr("content.a.clear.path.for.families.and.care.teams.t.ceba90db9f")} items={[
            { title: tr("content.verified.providers.2b541c0e23"), description: tr("content.a.structured.foundation.for.trusted.provid.e0a8e0659a"), icon: ShieldCheck },
            { title: tr("content.family.context.6b3221e9af"), description: tr("content.provider.journeys.designed.around.relevant.74c6b9aa02"), icon: HeartPulse },
            { title: tr("content.network.access.0f04ef9e75"), description: tr("content.scalable.participation.paths.for.independe.d7c70fcbed"), icon: Users }
        ]}/>
      <PageSection id="clinic-network" eyebrow={tr("content.clinic.network.4f04c0d4c8")} title={tr("content.clinic.network.4f04c0d4c8")} description={tr("content.architecture.for.clinics.hospitals.materni.e9e8c24306")} items={[
            { title: tr("content.clinics.hospitals.10ab8d3373"), description: tr("content.dedicated.entry.points.for.organizations.j.5937b9efaf"), icon: Building2 },
            { title: tr("content.specialist.care.daeec0f59a"), description: tr("content.structured.categories.for.ob.gyn.pediatric.10722fda32"), icon: Stethoscope }
        ]} tone="soft"/>
      <PageSection id="provider-program" eyebrow={tr("content.provider.program.391e423a3d")} title={tr("content.provider.program.391e423a3d")} description={tr("content.a.scalable.program.area.for.credentialing..0115b64c2c")} items={[
            { title: tr("content.application.b291beb879"), description: tr("content.provider.interest.and.qualification.journe.9a3f7b89e3"), icon: ShieldCheck },
            { title: tr("content.onboarding.8d49e065a3"), description: tr("content.network.setup.and.service.configuration.pa.1d2780b9d6"), icon: Users },
            { title: tr("content.partnership.de47636075"), description: tr("content.ongoing.collaboration.and.support.structur.ac6376524d"), icon: HeartPulse }
        ]}/>
      <PageCTA id="healthcare-partnership" title={tr("content.healthcare.partnership.7a2383150b")} description={tr("content.connect.with.the.blossom.baby.team.about.c.16b776f5c6")} label={tr("content.contact.healthcare.team.5cb19b93a7")} to="/contact?topic=healthcare"/>
    </>);
}
