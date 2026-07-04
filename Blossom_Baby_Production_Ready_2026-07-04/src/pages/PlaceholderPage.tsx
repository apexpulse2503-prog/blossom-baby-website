import { tr } from '../localization/runtime';
import { Construction } from 'lucide-react';
import { BookOpen, FileText, Heart, Image, MessageCircle, Sparkles, Users } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import AbstractVisual from '../components/AbstractVisual';
import { useLocation } from 'react-router-dom';
type PlaceholderPageProps = {
    title: string;
    description: string;
};
export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
    const { pathname } = useLocation();
    const isPress = pathname.endsWith('/press');
    if (isPress) return (<>
      <PageHero eyebrow={tr("content.press.ea683ad616")} title={title} highlight="" description={description} icon={FileText}/>
      <section className="px-4 pb-16 sm:pb-20 bg-bg"><div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5"><AbstractVisual variant="ecosystem-map" title={tr("content.global.family.infrastructure.660b8c4a58")} className="h-64 rounded-4xl"/><AbstractVisual variant="leia-signal" title={tr("phaseX.media.leia")} className="h-64 rounded-4xl"/><AbstractVisual variant="knowledge-library" title={tr("content.press.media.613ea387f4")} className="h-64 rounded-4xl"/></div></section>
      <PageSection id="press-overview" eyebrow={tr("content.press.media.613ea387f4")} title={tr("content.global.family.infrastructure.660b8c4a58")} description={tr("content.a.dedicated.destination.for.media.speaking.dce573d58e")} items={[
        { title: tr("phaseX.business.who"), description: tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a"), icon: Users },
        { title: tr("content.the.app.e37142db23"), description: tr("content.every.pixel.designed.for.the.exhausted.new.109a3a680f"), icon: Sparkles },
        { title: tr("content.leia.e71b60237e"), description: tr("phase11.leia.story.description"), icon: Heart },
        { title: tr("content.our.story.c8927cf4e8"), description: tr("media.about.whyDescription"), icon: BookOpen },
        { title: tr("content.press.contact.c7f1fb0dfa"), description: tr("content.a.dedicated.destination.for.media.speaking.dce573d58e"), icon: MessageCircle, to: "/contact?topic=press", actionLabel: tr("content.contact.the.team.322881674b") },
        { title: tr("phaseX.media.partner"), description: tr("phase11.trust.description"), icon: Image },
        { title: tr("content.press.media.613ea387f4"), description: tr("phase20.family.beforeLaunch"), icon: FileText },
        { title: tr("phaseX.media.video"), description: tr("phase11.early.benefit.previews"), icon: Image },
      ]}/>
      <section className="px-4 py-16 bg-white"><div className="max-w-4xl mx-auto card-base p-8 sm:p-10 text-center"><h2 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("content.press.team.287b08da35")}</h2><p className="text-text-secondary mb-7">{tr("content.a.dedicated.destination.for.media.speaking.dce573d58e")}</p><LocalizedLink to="/contact?topic=press" className="btn-primary">{tr("content.press.contact.c7f1fb0dfa")}</LocalizedLink></div></section>
    </>);
    return (<>
      <PageHero eyebrow={tr("content.join.our.mission.8718c5a890")} title={title} highlight="" description={description} icon={Construction}/>
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto text-center card-base p-10">
          <p className="text-text-secondary text-lg mb-7">{description}</p>
          <LocalizedLink to="/contact" className="btn-primary">{tr("content.contact.the.team.322881674b")}</LocalizedLink>
        </div>
      </section>
    </>);
}
