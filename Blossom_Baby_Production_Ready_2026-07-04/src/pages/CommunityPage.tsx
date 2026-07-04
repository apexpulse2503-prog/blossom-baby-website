import { tr } from '../localization/runtime';
import { BookOpen, Heart, MessageCircle, Users } from 'lucide-react';
import PageCTA from '../components/page/PageCTA';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import FollowLeiaBar from '../components/leia/FollowLeiaBar';
export default function CommunityPage() {
    return (<>
      <PageHero eyebrow={tr("content.community.bfd58ee3a2")} title={tr("content.families.growing.cb604e2f9c")} highlight={tr("content.together.a4bc67f330")} description={tr("content.a.dedicated.community.destination.for.fami.7e96057eaa")} icon={Users} primaryAction={{ label: tr("content.join.early.access.ca500d1f8a"), to: "/#early-access" }} secondaryAction={{ label: tr("content.meet.leia.2524bae0b0"), to: "/leia" }}/>
      <FollowLeiaBar />
      <PageSection id="family-community" eyebrow={tr("content.family.community.73c1e5b57e")} title={tr("content.family.community.73c1e5b57e")} description={tr("content.a.scalable.home.for.local.groups.stage.bas.4c62af5613")} items={[
            { title: tr("content.parent.groups.fb78bbef82"), description: tr("content.communities.organized.around.stage.locatio.cd8a9861d9"), icon: Users },
            { title: tr("content.shared.support.1ce341e603"), description: tr("content.a.structured.space.for.questions.encourage.143448f788"), icon: MessageCircle },
            { title: tr("content.expert.knowledge.2a94e0942d"), description: tr("content.a.future.ready.destination.for.moderated.e.6e4197a53c"), icon: BookOpen }
        ]}/>
      <PageSection id="parent-stories" eyebrow={tr("content.parent.stories.4cdbc41c80")} title={tr("content.parent.stories.4cdbc41c80")} description={tr("content.an.architecture.for.community.voices.famil.da2d8c7669")} items={[
            { title: tr("content.pregnancy.journeys.af8d16ff18"), description: tr("content.stories.from.families.preparing.for.a.new..6446327285"), icon: Heart },
            { title: tr("content.growing.families.f327a3a00c"), description: tr("content.experiences.from.newborn.life.through.earl.b96f9ae221"), icon: Users }
        ]} tone="soft"/>
      <PageSection id="benefits" eyebrow={tr("content.benefits.927f406737")} title={tr("content.community.benefits.2e931dd033")} items={[
            { title: tr("content.belonging.970f901692"), description: tr("content.find.people.who.understand.the.same.stage..f0edbbef0b"), icon: Heart },
            { title: tr("content.connection.6512ee1541"), description: tr("content.build.local.and.global.family.support.netw.69e88afa5f"), icon: Users },
            { title: tr("content.confidence.82fa7d52c8"), description: tr("content.learn.from.trusted.experiences.and.moderat.a6e4789bc6"), icon: BookOpen }
        ]}/>
      <PageCTA id="community-cta" title={tr("content.join.the.blossom.baby.community.d997805ac1")} description={tr("content.start.with.early.access.and.be.ready.when..7bcf12c5f1")} label={tr("content.join.early.access.ca500d1f8a")} to="/#early-access"/>
    </>);
}
