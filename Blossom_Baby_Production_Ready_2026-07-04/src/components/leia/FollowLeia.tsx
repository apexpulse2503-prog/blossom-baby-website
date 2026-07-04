import {
  Facebook,
  Instagram,
  Linkedin,
  Music2,
  Podcast,
  Send,
  Smartphone,
  Youtube,
} from 'lucide-react';
import LocalizedLink from '../../localization/LocalizedLink';
import { tr } from '../../localization/runtime';
import { paths } from '../../routes/paths';
import { getActiveSocialChannels, socialChannels, type SocialChannelId } from '../../social/channels';
import { trackMediaEvent } from '../../media/analytics';

const icons: Partial<Record<SocialChannelId, typeof Instagram>> = {
  instagram: Instagram,
  tiktok: Music2,
  youtube: Youtube,
  telegram: Send,
  facebook: Facebook,
  linkedin: Linkedin,
  podcast: Podcast,
  mobileApp: Smartphone,
};

type FollowLeiaProps = {
  variant?: 'default' | 'dark' | 'compact' | 'menu';
  className?: string;
};

export default function FollowLeia({
  variant = 'default',
  className = '',
}: FollowLeiaProps) {
  const active = getActiveSocialChannels();
  const dark = variant === 'dark';
  const compact = variant === 'compact' || variant === 'menu';

  return (
    <div className={`${compact ? 'flex items-center gap-2' : 'rounded-3xl border p-5'} ${
      dark
        ? 'border-white/10 bg-white/5 text-white'
        : compact
          ? ''
          : 'border-primary/15 bg-primary/[0.04] text-text-primary'
    } ${className}`}>
      <LocalizedLink
        to={paths.leia}
        className={`${compact ? 'inline-flex min-h-11 items-center px-2 text-sm font-semibold' : 'inline-flex min-h-11 items-center font-serif text-xl font-bold mb-1'} ${
          dark ? 'text-white' : 'text-text-primary'
        }`}
      >
        {tr('media.followLeia.title')}
      </LocalizedLink>
      {!compact && (
        <p className={`text-sm mb-4 ${dark ? 'text-white/55' : 'text-text-secondary'}`}>
          {tr('media.followLeia.description')}
        </p>
      )}

      {active.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {active.map((channel) => {
            const Icon = icons[channel.id] ?? Send;
            return (
              <a
                key={channel.id}
                href={channel.url ?? undefined}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackMediaEvent({ name: 'social_click', channel: channel.id })}
                aria-label={channel.label}
                className={`${compact ? 'w-11 h-11' : 'w-10 h-10'} rounded-xl flex items-center justify-center transition-colors ${
                  dark
                    ? 'bg-white/5 text-white/60 hover:text-white'
                    : 'bg-white text-text-secondary hover:text-primary shadow-soft'
                }`}
              >
                <Icon size={compact ? 15 : 18} />
              </a>
            );
          })}
        </div>
      ) : (
        !compact && (
          <div className="flex flex-wrap gap-2">
            {socialChannels.slice(0, 6).map((channel) => {
              const Icon = icons[channel.id] ?? Send;
              return (
                <button
                  type="button"
                  disabled
                  key={channel.id}
                  title={tr('media.followLeia.notConfigured')}
                  aria-label={`${channel.label}: ${tr('media.followLeia.notConfigured')}`}
                  className={`w-11 h-11 rounded-xl flex items-center justify-center cursor-not-allowed ${
                    dark ? 'bg-white/5 text-white/25' : 'bg-white text-text-muted/50'
                  }`}
                >
                  <Icon size={16} />
                </button>
              );
            })}
          </div>
        )
      )}

      {variant === 'menu' && (
        <LocalizedLink
          to={paths.leia}
          className="min-h-11 inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold"
        >
          {tr('media.followLeia.openHub')}
        </LocalizedLink>
      )}
    </div>
  );
}
