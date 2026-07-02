import {
  BookOpen,
  Brain,
  Headphones,
  MessageCircle,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import FollowLeia from '../components/leia/FollowLeia';
import MediaCollection from '../components/leia/MediaCollection';
import NewsletterSignup from '../components/leia/NewsletterSignup';
import SocialProofGrid from '../components/leia/SocialProofGrid';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import { tr } from '../localization/runtime';
import { paths } from '../routes/paths';
import LocalizedLink from '../localization/LocalizedLink';
import { mediaCatalog } from '../media/repository';

export default function LeiaHubPage() {
  return (
    <>
      <PageHero
        eyebrow={tr('media.leiaHub.eyebrow')}
        title={tr('media.leiaHub.title')}
        highlight={tr('media.leiaHub.highlight')}
        description={tr('media.leiaHub.description')}
        icon={Sparkles}
        primaryAction={{ label: tr('media.navigation.ask'), to: paths.askLeia }}
        secondaryAction={{ label: tr('content.join.early.access.ca500d1f8a'), to: '/#early-access' }}
      />
      <PageSection
        id="who-is-leia"
        eyebrow={tr('media.leiaHub.who.eyebrow')}
        title={tr('media.leiaHub.who.title')}
        description={tr('media.leiaHub.who.description')}
        items={[
          { title: tr('media.leiaHub.who.teacher'), description: tr('media.leiaHub.who.teacherDescription'), icon: BookOpen },
          { title: tr('media.leiaHub.who.guide'), description: tr('media.leiaHub.who.guideDescription'), icon: Brain },
          { title: tr('media.leiaHub.who.voice'), description: tr('media.leiaHub.who.voiceDescription'), icon: MessageCircle },
        ]}
      />
      <section id="leia-social-proof" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-tag mx-auto mb-5">{tr('media.proof.eyebrow')}</div>
            <h2 className="font-serif text-4xl font-bold text-text-primary">
              {tr('media.proof.title')}
            </h2>
          </div>
          <SocialProofGrid />
        </div>
      </section>
      <PageSection
        id="media-centers"
        eyebrow={tr('media.leiaHub.explore')}
        title={tr('media.leiaHub.mediaTitle')}
        items={[
          { title: tr('media.videos.title'), description: tr('media.videos.description'), icon: Play },
          { title: tr('media.podcast.title'), description: tr('media.podcast.description'), icon: Headphones },
          { title: tr('media.articles.title'), description: tr('media.articles.description'), icon: BookOpen },
        ]}
        tone="soft"
      />
      <div className="bg-bg px-4 pb-20">
        <nav className="max-w-5xl mx-auto flex flex-wrap justify-center gap-3" aria-label={tr('media.leiaHub.explore')}>
          {[
            [paths.leiaVideos, tr('media.navigation.videos')],
            [paths.leiaShorts, tr('media.navigation.shorts')],
            [paths.leiaPodcast, tr('media.navigation.podcast')],
            [paths.leiaArticles, tr('media.navigation.articles')],
            [paths.askLeia, tr('media.navigation.ask')],
            [paths.aboutLeia, tr('media.about.title')],
            [paths.leiaStory, tr('media.timeline.title')],
          ].map(([to, label]) => (
            <LocalizedLink key={to} to={to} className="btn-secondary">
              {label}
            </LocalizedLink>
          ))}
        </nav>
      </div>
      <section id="latest-videos" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag mb-6">{tr('media.leiaHub.latestVideos')}</div>
          <MediaCollection items={mediaCatalog.videos.slice(0, 3)} />
        </div>
      </section>
      <PageSection
        id="popular-videos"
        eyebrow={tr('media.leiaHub.popularVideos')}
        title={tr('media.leiaHub.popularVideos')}
        description={tr('media.leiaHub.popularDescription')}
        items={[{ title: tr('media.videos.trending'), description: tr('media.videos.trendingDescription'), icon: Play }]}
        tone="soft"
      />
      <div className="bg-bg px-4 pb-20 text-center">
        <LocalizedLink to={paths.askLeia} className="btn-primary">
          {tr('media.navigation.ask')}
        </LocalizedLink>
      </div>
      <section id="latest-articles" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag mb-6">{tr('media.leiaHub.latestArticles')}</div>
          <MediaCollection items={mediaCatalog.articles.slice(0, 3)} />
        </div>
      </section>
      <section id="podcast-episodes" className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag mb-6">{tr('media.leiaHub.podcastEpisodes')}</div>
          <MediaCollection items={mediaCatalog.podcasts.slice(0, 3)} />
        </div>
      </section>
      <PageSection
        id="community-highlights"
        eyebrow={tr('media.leiaHub.communityHighlights')}
        title={tr('media.leiaHub.communityHighlights')}
        description={tr('media.leiaHub.communityDescription')}
        items={[{ title: tr('media.leiaHub.familyVoices'), description: tr('media.leiaHub.familyVoicesDescription'), icon: Users }]}
      />
      <PageSection
        id="ask-leia"
        eyebrow={tr('media.ask.title')}
        title={tr('media.ask.title')}
        description={tr('media.ask.description')}
        items={[{ title: tr('media.ask.openCenter'), description: tr('media.ask.centerDescription'), icon: MessageCircle }]}
        tone="soft"
      />
      <section id="follow-leia" className="section-padding bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <FollowLeia />
          <NewsletterSignup defaultNewsletter="leia-weekly" />
        </div>
      </section>
    </>
  );
}
