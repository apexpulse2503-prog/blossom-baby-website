import { Bookmark, Heart, MessageCircle, Share2 } from 'lucide-react';
import type { Engagement } from '../../media/types';
import { tr } from '../../localization/runtime';

type EngagementActionsProps = {
  engagement: Engagement;
};

export default function EngagementActions({ engagement }: EngagementActionsProps) {
  const actions = [
    { enabled: engagement.likesEnabled, label: tr('media.engagement.like'), icon: Heart },
    { enabled: engagement.commentsEnabled, label: tr('media.engagement.comment'), icon: MessageCircle },
    { enabled: engagement.sharesEnabled, label: tr('media.engagement.share'), icon: Share2 },
    { enabled: engagement.bookmarksEnabled, label: tr('media.engagement.bookmark'), icon: Bookmark },
  ];

  return (
    <div className="flex items-center gap-2 mt-5 pt-4 border-t border-text-primary/5">
      {actions.map(({ enabled, label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          disabled={!enabled}
          aria-label={label}
          className="w-8 h-8 rounded-lg bg-bg text-text-muted flex items-center justify-center disabled:opacity-35"
        >
          <Icon size={14} />
        </button>
      ))}
    </div>
  );
}
