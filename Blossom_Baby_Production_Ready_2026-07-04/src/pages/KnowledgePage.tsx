import { tr } from '../localization/runtime';
import { Baby, BookOpen, Brain, Heart, Sparkles, Users } from 'lucide-react';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import PageCTA from '../components/page/PageCTA';
import FollowLeiaBar from '../components/leia/FollowLeiaBar';
import { getKnowledgeArticles, type KnowledgeCategory } from '../seo/contentRegistry';
import AbstractVisual from '../components/AbstractVisual';

const articleItems = (category: KnowledgeCategory, icon: typeof Heart) =>
  getKnowledgeArticles(category).map((article) => ({
    title: article.title,
    description: article.description,
    meta: `${article.readingTimeMinutes} ${tr('seo.article.minutes')}`,
    icon,
    to: `/knowledge/${article.category}/${article.slug}`,
    actionLabel: tr('phase4.articles.read'),
  }));

export default function KnowledgePage() {
    return (<>
      <PageHero eyebrow={tr("content.knowledge.center.fc910ab57b")} title={tr("content.trusted.knowledge.for.3098159edc")} highlight={tr("content.family.life.60750c7534")} description={tr("content.a.scalable.content.architecture.for.pregna.7517be826c")} icon={BookOpen} primaryAction={{ label: tr("media.navigation.articles"), to: "/leia/articles" }} secondaryAction={{ label: tr("content.meet.leia.2524bae0b0"), to: "/leia" }}/>
      <FollowLeiaBar />
      <PageSection id="pregnancy" eyebrow={tr("content.pregnancy.e7511e02e6")} title={tr("content.pregnancy.e7511e02e6")} description={tr("content.future.ready.article.and.guide.categories..eb139d5f52")} items={articleItems('pregnancy', Heart)}/>
      <PageSection id="baby" eyebrow={tr("content.baby.13c3d98d3a")} title={tr("content.baby.13c3d98d3a")} description={tr("content.a.content.destination.for.development.feed.8455997bc8")} items={articleItems('baby', Baby)} tone="soft"/>
      <PageSection id="mom" eyebrow={tr("content.mom.0967082f2a")} title={tr("content.mom.0967082f2a")} description={tr("content.a.content.destination.for.recovery.mental..e3deb4756e")} items={articleItems('mom', Heart)}/>
      <PageSection id="family" eyebrow={tr("content.family.4efb6cb7c0")} title={tr("content.family.4efb6cb7c0")} description={tr("content.a.content.destination.for.relationships.ro.4b1e4aa7ea")} items={articleItems('family', Users)} tone="soft"/>
      <PageSection id="healthcare" eyebrow={tr("content.healthcare.bb6cad8763")} title={tr("content.healthcare.bb6cad8763")} description={tr("phase11.healthcare.description")} items={[
        { title: tr("phase11.healthcare.education.title"), description: tr("phase11.healthcare.education.description"), icon: Heart, to: "/healthcare", actionLabel: tr("phase4.articles.read") },
        { title: tr("phase11.healthcare.review.title"), description: tr("phase11.healthcare.review.description"), icon: BookOpen, to: "/healthcare", actionLabel: tr("phase4.articles.read") },
        { title: tr("phase11.healthcare.escalation.title"), description: tr("phase11.healthcare.escalation.description"), icon: Users, to: "/healthcare", actionLabel: tr("phase4.articles.read") }
      ]}/>
      <PageSection id="leia-articles" eyebrow={tr("content.leia.articles.df9faefaae")} title={tr("content.leia.articles.df9faefaae")} description={tr("content.a.dedicated.architecture.for.leia.supporte.567c8e61ac")} items={articleItems('leia', Brain)} tone="soft"/>
      <PageSection id="research" eyebrow={tr("phaseX.knowledge.research")} title={tr("phaseX.knowledge.research")} description={tr("phaseX.knowledge.researchDescription")} items={[
        { title: tr("content.evidence.based.knowledge.69ffde0f71"), description: tr("content.future.content.reviewed.by.qualified.contr.09bb59c53a"), icon: BookOpen, to: "/leia/articles", actionLabel: tr("phase4.articles.read") },
        { title: tr("phase3.preview.source"), description: tr("phase11.healthcare.review.description"), icon: Sparkles, to: "/leia/articles", actionLabel: tr("phase4.articles.read") },
        { title: tr("phase3.principles.context"), description: tr("content.localized.for.every.culture.language.and.h.e0c705bcbf"), icon: Brain, to: "/leia/articles", actionLabel: tr("phase4.articles.read") }
      ]}/>
      <PageSection id="community" eyebrow={tr("content.community.bfd58ee3a2")} title={tr("content.community.bfd58ee3a2")} description={tr("phase11.community.description")} items={[
        { title: tr("content.parent.groups.fb78bbef82"), description: tr("content.communities.organized.around.stage.locatio.cd8a9861d9"), icon: Users, to: "/community", actionLabel: tr("phase4.articles.read") },
        { title: tr("content.story.sharing.e16b0e1a61"), description: tr("content.an.architecture.for.community.voices.famil.da2d8c7669"), icon: Heart, to: "/community", actionLabel: tr("phase4.articles.read") },
        { title: tr("content.local.networks.3ce744bd4c"), description: tr("content.build.local.and.global.family.support.netw.69e88afa5f"), icon: Users, to: "/community", actionLabel: tr("phase4.articles.read") }
      ]} tone="soft"/>
      <section className="px-4 py-16 bg-white"><div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5"><AbstractVisual variant="knowledge-library" title={tr("phaseX.media.app")} className="h-64 rounded-4xl"/><AbstractVisual variant="leia-signal" title={tr("phaseX.media.video")} className="h-64 rounded-4xl"/><AbstractVisual variant="community" title={tr("phaseX.media.community")} className="h-64 rounded-4xl"/></div><p className="text-center text-text-muted text-xs mt-5">{tr("phaseX.media.replace")}</p></section>
      <PageSection id="featured-content" eyebrow={tr("content.featured.content.920b24c329")} title={tr("content.featured.content.920b24c329")} description={tr("content.editorial.placement.for.selected.guides.ex.c0a7ddb888")} items={[
            { title: tr("content.featured.guides.91b23938be"), description: tr("content.curated.foundational.resources.for.familie.cfd5a7688c"), icon: Sparkles },
            { title: tr("content.expert.content.555685fa77"), description: tr("content.future.content.reviewed.by.qualified.contr.09bb59c53a"), icon: BookOpen }
        ]} tone="soft"/>
      <PageCTA id="knowledge-cta" title={tr("content.trusted.knowledge.for.3098159edc")} description={tr("content.a.scalable.content.architecture.for.pregna.7517be826c")} label={tr("content.join.early.access.ca500d1f8a")} to="/#early-access"/>
    </>);
}
